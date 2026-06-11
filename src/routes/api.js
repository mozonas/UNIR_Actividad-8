const { Router } = require('express');
const router = Router();
console.log('Cargando rutas...');
// Importa las rutas de la carpeta api
const autoresRoutes = require('./api/autores.routes');
const postsRoutes = require('./api/posts.routes');

// Monta las rutas
router.use('/autores', autoresRoutes);
router.use('/posts', postsRoutes);

module.exports = router;
