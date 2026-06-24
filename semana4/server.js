const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});


// salida que mostro:
//carit@CARO_PALMA MINGW64 ~/Modulo-2-Programadores-Para-La-Paz/semana4 (main)
//$ node server.js
//Servidor ejecutándose en puerto 3000