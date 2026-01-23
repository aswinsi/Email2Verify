/**
 * SMTP Verification Microservice
 * 
 * This standalone service handles SMTP mailbox verification.
 * Deploy this on a VPS or server that allows outbound connections on port 25.
 * 
 * Environment Variables:
 * - PORT: Port to run the service on (default: 3025)
 * - API_SECRET: Optional shared secret for authentication
 * 
 * Usage:
 * POST /verify
 * Body: { "email": "user@example.com" }
 * Headers: { "x-api-secret": "your-secret" } (if API_SECRET is set)
 */

const express = require('express');
const cors = require('cors');
const net = require('net');
const dns = require('dns');
const { promisify } = require('util');

const app = express();
const PORT = process.env.PORT || 3025;
const API_SECRET = process.env.API_SECRET;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Security: Require API_SECRET in production
if (NODE_ENV === 'production' && !API_SECRET) {
  console.error('FATAL: API_SECRET environment variable is required in production mode.');
  console.error('Set API_SECRET to a secure random string before starting the service.');
  process.exit(1);
}

const resolveMx = promisify(dns.resolveMx);

// Only allow CORS from specific origins in production
const corsOptions = {
  origin: NODE_ENV === 'production' ? process.env.ALLOWED_ORIGINS?.split(',') || false : true,
};

app.use(cors(corsOptions));
app.use(express.json());

// Simple auth middleware
const authMiddleware = (req, res, next) => {
  if (API_SECRET) {
    const providedSecret = req.headers['x-api-secret'];
    if (providedSecret !== API_SECRET) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }
  next();
};

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'smtp-verification', timestamp: new Date().toISOString() });
});

// SMTP verification endpoint
app.post('/verify', authMiddleware, async (req, res) => {
  const { email } = req.body;
  
  if (!email || typeof email !== 'string') {
    return res.status(400).json({ error: 'Email is required' });
  }

  const [localPart, domain] = email.split('@');
  if (!localPart || !domain) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  try {
    // Get MX records
    let mxRecords;
    try {
      mxRecords = await resolveMx(domain);
      if (!mxRecords || mxRecords.length === 0) {
        return res.json({
          email,
          smtpConnected: false,
          mailboxExists: null,
          error: 'No MX records found',
        });
      }
    } catch (err) {
      return res.json({
        email,
        smtpConnected: false,
        mailboxExists: null,
        error: 'DNS resolution failed',
      });
    }

    // Sort by priority and get primary MX
    mxRecords.sort((a, b) => a.priority - b.priority);
    const smtpHost = mxRecords[0].exchange;

    // Perform SMTP verification
    const result = await performSmtpVerification(email, smtpHost);
    
    // Catch-all detection
    let catchAll = null;
    if (result.mailboxExists === true) {
      const randomLocalParts = [
        `nonexistent.${Math.random().toString(36).substring(7)}`,
        `verify.test.${Math.random().toString(36).substring(7)}`
      ];
      
      let catchAllDetected = true;
      for (const localPart of randomLocalParts) {
        const testEmail = `${localPart}@${domain}`;
        const testResult = await performSmtpVerification(testEmail, smtpHost);
        // If any random address is rejected (550), it's NOT a catch-all
        if (testResult.mailboxExists === false) {
          catchAllDetected = false;
          break;
        }
        // If we get an error or greylist, we can't be sure, so we stay null or keep checking
        if (testResult.mailboxExists === null) {
           catchAllDetected = false; // If we can't verify random addresses, don't claim catch-all
           break;
        }
      }
      
      catchAll = catchAllDetected;
    }

    res.json({
      email,
      smtpHost,
      smtpConnected: result.connected,
      mailboxExists: result.mailboxExists,
      catchAll: catchAll,
      responseCode: result.code,
      responseMessage: result.message,
    });

  } catch (err) {
    console.error(`Error verifying ${email}:`, err.message);
    res.json({
      email,
      smtpConnected: false,
      mailboxExists: null,
      error: err.message,
    });
  }
});

/**
 * Perform SMTP verification for an email address
 */
function performSmtpVerification(email, smtpHost) {
  return new Promise((resolve) => {
    const result = {
      connected: false,
      mailboxExists: null,
      code: null,
      message: null,
    };

    const socket = net.createConnection(25, smtpHost);
    socket.setTimeout(15000);

    let step = 0;
    let buffer = '';

    const send = (data) => {
      if (!socket.destroyed) {
        socket.write(data + '\r\n');
      }
    };

    const cleanup = () => {
      if (!socket.destroyed) {
        try { send('QUIT'); } catch (e) {}
        socket.destroy();
      }
    };

    socket.on('connect', () => {
      result.connected = true;
    });

    socket.on('data', (data) => {
      buffer += data.toString();
      
      // Process complete responses (ending with \r\n)
      const lines = buffer.split('\r\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.trim()) continue;
        
        const code = parseInt(line.substring(0, 3));
        
        if (step === 0 && code === 220) {
          // Greeting received, send EHLO
          send('EHLO smtp-verify.local');
          step = 1;
        } else if (step === 1 && code === 250) {
          // EHLO accepted, send MAIL FROM
          send('MAIL FROM:<verify@smtp-verify.local>');
          step = 2;
        } else if (step === 2 && code === 250) {
          // MAIL FROM accepted, send RCPT TO after small delay
          setTimeout(() => {
            send(`RCPT TO:<${email}>`);
            step = 3;
          }, 500 + Math.random() * 1000);
        } else if (step === 3) {
          // RCPT TO response - this tells us if mailbox exists
          result.code = code;
          result.message = line;

          if (code === 250 || code === 251) {
            // 250 = OK, 251 = User not local but will forward
            result.mailboxExists = true;
          } else if (code === 550 || code === 551 || code === 552 || code === 553 || code === 554) {
            // 550 = User unknown, 551 = User not local, 552 = Storage exceeded
            // 553 = Mailbox name not allowed, 554 = Transaction failed
            result.mailboxExists = false;
          } else if (code >= 400 && code < 500) {
            // Temporary failure (greylisting, rate limiting)
            result.mailboxExists = null;
          }

          cleanup();
          resolve(result);
          return;
        }
      }
    });

    socket.on('timeout', () => {
      result.message = 'Connection timeout';
      cleanup();
      resolve(result);
    });

    socket.on('error', (err) => {
      result.message = err.message;
      cleanup();
      resolve(result);
    });

    socket.on('close', () => {
      resolve(result);
    });
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SMTP Verification Service running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Verify endpoint: POST http://localhost:${PORT}/verify`);
  if (API_SECRET) {
    console.log('Authentication: Required (x-api-secret header)');
  } else {
    console.log('Authentication: Disabled (set API_SECRET env to enable)');
  }
});
