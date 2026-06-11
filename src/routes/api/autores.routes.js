const router = require('express').Router();

const {
    getAutores,
    getAutorById,
    createAutor
} = require('../../controllers/autores.controller');

// GET /api/autores
router.get('/', getAutores);

// GET /api/autores/:id
router.get('/:id', getAutorById);

// POST /api/autores
router.post('/', createAutor);

module.exports = router;
