const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
const ROOT = __dirname;

app.use(express.static(ROOT, {
  extensions: ['html'],
  index: 'index.html',
  maxAge: 0
}));

app.use((req, res) => {
  const notFound = path.join(ROOT, '404.html');
  if (fs.existsSync(notFound) && req.accepts('html')) {
    return res.status(404).sendFile(notFound);
  }
  res.status(404).type('text/plain').send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
