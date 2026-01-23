const fs = require('fs');
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function importDomains() {
  const content = fs.readFileSync('attached_assets/Disposable_Emails_-_Sheet1_1769154006047.csv', 'utf-8');
  const lines = content.split('\n').map(l => l.trim().toLowerCase()).filter(l => l && l.length > 0);
  
  console.log(`Found ${lines.length} domains to import`);
  
  const batchSize = 1000;
  let imported = 0;
  
  for (let i = 0; i < lines.length; i += batchSize) {
    const batch = lines.slice(i, i + batchSize);
    const values = batch.map((domain, idx) => `($${idx + 1})`).join(',');
    const query = `INSERT INTO disposable_domains (domain) VALUES ${values} ON CONFLICT (domain) DO NOTHING`;
    
    try {
      await pool.query(query, batch);
      imported += batch.length;
      if (imported % 10000 === 0 || i + batchSize >= lines.length) {
        console.log(`Imported ${imported}/${lines.length} domains...`);
      }
    } catch (err) {
      console.error(`Error importing batch at ${i}:`, err.message);
    }
  }
  
  const result = await pool.query('SELECT COUNT(*) FROM disposable_domains');
  console.log(`Total domains in database: ${result.rows[0].count}`);
  
  await pool.end();
}

importDomains().catch(console.error);
