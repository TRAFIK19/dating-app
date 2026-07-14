const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Sugar Community API' });
});

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});
