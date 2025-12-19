const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('public'));
app.set('view engine', 'html');
app.engine('html', (filePath, data, cb) => {
  const fs = require('fs');
  fs.readFile(filePath, 'utf-8', (err, content) => {
    if (err) return cb(err);
    const html = content.replace(/{{(\w+)}}/g, (match, p1) => data[p1] || '');
    return cb(null, html);
  });
});
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

// Start server
app.listen(PORT, () => {
  console.log(`Portfolio website running at http://localhost:${PORT}`);
});
