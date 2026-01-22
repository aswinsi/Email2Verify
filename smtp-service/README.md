# SMTP Verification Microservice

A standalone SMTP verification service that can be deployed on a VPS or any server with port 25 access.

## Why This Exists

Cloud platforms like Replit, Heroku, and many others block outbound connections on port 25 (SMTP) to prevent spam. This service needs to run on infrastructure that allows SMTP connections (like a VPS from DigitalOcean, Linode, Vultr, etc.).

## Deployment Options

### Option 1: VPS (Recommended)

1. **Get a VPS** from providers like:
   - DigitalOcean ($4-6/month)
   - Linode ($5/month)
   - Vultr ($3.50-5/month)
   - Hetzner (€4/month)

2. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone and run**:
   ```bash
   git clone <your-repo> smtp-service
   cd smtp-service
   npm install
   npm start
   ```

4. **Run with PM2** (recommended for production):
   ```bash
   npm install -g pm2
   pm2 start index.js --name smtp-verify
   pm2 startup
   pm2 save
   ```

5. **Setup with Nginx** (optional, for HTTPS):
   ```nginx
   server {
       listen 443 ssl;
       server_name smtp.yourdomain.com;
       
       ssl_certificate /etc/letsencrypt/live/smtp.yourdomain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/smtp.yourdomain.com/privkey.pem;
       
       location / {
           proxy_pass http://localhost:3025;
           proxy_http_version 1.1;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

### Option 2: Railway/Render

Some platforms still allow port 25. Try:
- Railway.app
- Render.com
- Fly.io

## Configuration

| Environment Variable | Description | Default |
|---------------------|-------------|---------|
| `PORT` | Port to run the service | 3025 |
| `API_SECRET` | **Required in production** - Shared secret for authentication | none (disabled in dev) |
| `NODE_ENV` | Environment mode (`development` or `production`) | development |
| `ALLOWED_ORIGINS` | Comma-separated list of allowed CORS origins (production only) | none (CORS disabled) |

**Security Note**: In production mode (`NODE_ENV=production`), the service will refuse to start if `API_SECRET` is not set.

## API Endpoints

### Health Check
```
GET /health
```

Response:
```json
{
  "status": "ok",
  "service": "smtp-verification",
  "timestamp": "2024-01-15T12:00:00.000Z"
}
```

### Verify Email
```
POST /verify
Content-Type: application/json
x-api-secret: your-secret-here

{
  "email": "user@example.com"
}
```

Response:
```json
{
  "email": "user@example.com",
  "smtpHost": "alt1.gmail-smtp-in.l.google.com",
  "smtpConnected": true,
  "mailboxExists": true,
  "responseCode": 250,
  "responseMessage": "250 2.1.5 OK"
}
```

## Security

1. **Always set API_SECRET** in production:
   ```bash
   export API_SECRET=your-very-long-random-secret
   ```

2. **Use HTTPS** in production (via Nginx/Caddy reverse proxy)

3. **Firewall**: Only allow traffic from your main application's IP

## Connecting to Your Main App

In your main application, set the environment variable:
```
SMTP_SERVICE_URL=https://smtp.yourdomain.com
SMTP_SERVICE_SECRET=your-secret-here
```

The main app will call this service when performing SMTP verification.
