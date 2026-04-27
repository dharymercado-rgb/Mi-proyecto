const bodyParser = require('body-parser');
const express = require('express');
const req = require('express/lib/request');
const app = express();
const PORT = 3000;

// Servir archivos del frontend
app.use(express.static('public'));

// Endpoint (API)
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: "Hola desde el servidor 🚀" });
});

// Encender servidor
app.listen(PORT, () => {
  console.log(`Servidor: http://localhost:${PORT}`);
});

// Libreria dotenv
require('dotenv').config();

app.use(bodyParser.json());

app.use(bodyParser.urlencoded({extended: true}));

app.use((req, res, next) => {
  const tiempo = new Date().toISOString();
  console.log(`LOG [${tiempo}] METODO ${req.method} URL ${req.url}`);
  next();
});

 // Permitir leer objetos json en laWs peticiones
app.use(express.json());

const validarAcceso = (req, res, next) => {
  const token = req.query.token;
  if (token === "admin123") {
    next();
  } else {
    res.status(401).send('<h1>401 Acceso no autorizado</h1><p>Token inválido o no proporcionado.</p>');
  }
};

app.get('/api/recurso', validarAcceso, (req, res) => {
  res.json({ 
    estado: "Conexion exitosa",
    date: "Este es un mensaje protegido desde el Backend",
    timestapm: new Date()
  });
});

app.use((req, res) => {
  res.status(404).send('<h1>404 Página no encontrada</h1><p>La ruta que buscas no existe.</p>');
});