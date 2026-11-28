const express = require('express');
const path = require('node:path');

// Cargar la conexión para crear/abrir la base de datos al iniciar el servidor.
require('./database/db');

const clientesRoutes = require('./routes/clientes.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Permite recibir datos JSON desde fetch() en el navegador.
app.use(express.json());

// API: las rutas se procesan antes de servir las páginas estáticas.
app.use('/api/clientes', clientesRoutes);

app.get('/api/estado', (req, res) => {
  res.json({ ok: true, mensaje: 'Servidor VetaByte y API disponibles.' });
});

// Sirve index.html, login.html y los archivos de js/.
app.use(express.static(__dirname));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`VetaByte corriendo en http://localhost:${PORT}`);
});
