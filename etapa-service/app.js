const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/iudigital')
  .then(() => console.log('MongoDB conectado - Etapa Service'))
  .catch(err => console.log(err));

app.use('/api/etapas', require('./routes/etapa.routes'));

app.listen(3004, () => {
  console.log('Etapa Service corriendo en puerto 3004');
});