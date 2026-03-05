const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/iudigital')
.then(() => console.log('MongoDB conectado - Proyecto Service'))
.catch(err => console.log(err));

const proyectoRoutes = require('./routes/proyecto.routes');
app.use('/api/proyectos', proyectoRoutes);

app.listen(4000, () => {
  console.log('Proyecto Service corriendo en puerto 4000');
});