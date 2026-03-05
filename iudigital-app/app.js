const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión MongoDB
mongoose.connect('mongodb://localhost:27017/iudigital')
.then(() => console.log('MongoDB conectado'))
.catch(err => console.log(err));

// 🔹 Importar rutas
const tipoProyectoRoutes = require('./routes/tipoProyecto.routes');

// 🔹 Usar rutas
app.use('/api/tipo-proyecto', tipoProyectoRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente 🚀');
});

// Puerto
app.listen(3000, () => {
  console.log('Servidor corriendo en el puerto 3000');
});

const clienteRoutes = require('./routes/cliente.routes');
app.use('/api/clientes', clienteRoutes);

const universidadRoutes = require('./routes/universidad.routes');
app.use('/api/universidades', universidadRoutes);

const etapaRoutes = require('./routes/etapa.routes');
app.use('/api/etapas', etapaRoutes);

const proyectoRoutes = require('./proyecto-service/proyecto.routes');
app.use('/api/proyectos', proyectoRoutes);