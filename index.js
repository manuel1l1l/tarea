const express = require('express');
const path = require('path');
const rutas = require('./routes/rutas');

const app = express();
const PORT = 3010;

// Configuración de EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));

// Middleware para archivos estáticos (opcional)
app.use(express.static('public'));

// Rutas
app.use('/', rutas);

// Servidor escuchando
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
