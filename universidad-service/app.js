const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/iudigital')
  .then(() => console.log('MongoDB conectado - Universidad Service'))
  .catch(err => console.log(err));

app.use('/api/universidades', require('./routes/universidad.routes'));

app.listen(3003, () => {
  console.log('Universidad Service corriendo en puerto 3003');
});