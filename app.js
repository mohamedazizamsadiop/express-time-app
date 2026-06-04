
const express = require('express');
const app = express();
const timeMiddleware = require('./middleware/timeMiddleware');

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(timeMiddleware);

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

app.listen(3000, () => console.log('Server running on port 3000'));
