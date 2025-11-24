const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5173;
const PUBLIC_DIR = path.join(__dirname, 'public');

app.use(express.static(PUBLIC_DIR, { extensions: ['html'] }));

// Always send back the SPA entry so refreshes work on static hosts.
app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Spend simulator running on http://localhost:${PORT}`);
});
