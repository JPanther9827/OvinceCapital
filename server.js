const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Capture leads (file-based)
app.post('/api/apply', (req, res) => {
  const lead = {
    ...req.body,
    timestamp: new Date().toISOString(),
    ip: req.ip
  };
  
  // Save to leads.json
  const leads = fs.existsSync('leads.json') 
    ? JSON.parse(fs.readFileSync('leads.json')) 
    : [];
  leads.unshift(lead);
  fs.writeFileSync('leads.json', JSON.stringify(leads, null, 2));
  
  console.log('✅ New lead:', lead.email);
  res.json({ 
    success: true, 
    message: 'Lead saved to leads.json!',
    leadCount: leads.length 
  });
});

// View leads
app.get('/api/leads', (req, res) => {
  const leads = fs.existsSync('leads.json') 
    ? JSON.parse(fs.readFileSync('leads.json')) 
    : [];
  res.json(leads);
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`🚀 Ovince Capital LIVE on ${PORT}`);
});
