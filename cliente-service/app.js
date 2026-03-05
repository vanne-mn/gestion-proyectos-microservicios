const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/iudigital')
  .then(() => console.log('MongoDB conectado - Cliente Service'))
  .catch(err => console.log(err));

app.use('/api/clientes', require('./routes/cliente.routes'));

app.listen(3001, () => {
  console.log('Cliente Service corriendo en puerto 3001');
});