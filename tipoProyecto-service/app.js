const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/iudigital')
  .then(() => console.log('MongoDB conectado - TipoProyecto Service'))
  .catch(err => console.log(err));

app.use('/api/tiposproyecto', require('./routes/tipoProyecto.routes'));

app.listen(3002, () => {
  console.log('TipoProyecto Service corriendo en puerto 3002');
});