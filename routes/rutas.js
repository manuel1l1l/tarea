const express = require('express');
const router = express.Router();

const artistas = ["Van Gog", "Beethoven", "Mozart", "Chopin", "Vivaldi"];

router.get('/', (req, res) => {
  res.render('home', { title: "Inicio", artistas });
});

router.get('/info', (req, res) => {
  res.render('info', { title: "Información" });
});

module.exports = router;
