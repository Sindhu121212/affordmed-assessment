const express = require('express');
const logger = require('./middleware/logger');

const app = express();

app.use(logger);

app.get('/test', (req, res) => {
  res.json({
    message: 'Logger working'
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});