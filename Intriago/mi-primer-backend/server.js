const express = require('express');
const app = express();
const PORT = 3000;

app.get('/mensaje', (req, res) => {
  res.json({
    mensaje: 'Hola desde el servidor'
  });
});

app.get('/datos', (req, res) => {
  res.json({
    mensaje: 'Hola soy Jeremy Intriago completando la practica de backend de la materia de desarrrollo basado en plataformas de la profe Tatiana "Pongame 10 profeee"',
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
