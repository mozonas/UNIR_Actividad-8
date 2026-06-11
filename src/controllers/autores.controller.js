const Autor = require('../models/autores.model');

// GET /api/autores
const getAutores = async (req, res) => {
    try {
        const [rows] = await Autor.getAll();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/autores/:id
const getAutorById = async (req, res) => {
    try {
        const [rows] = await Autor.getById(req.params.id);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Autor no encontrado' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST /api/autores
const createAutor = async (req, res) => {
    try {
        const { nombre, email, imagen } = req.body;
        const [result] = await Autor.create({ nombre, email, imagen });

        res.status(201).json({
            id: result.insertId,
            nombre,
            email,
            imagen
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAutores,
    getAutorById,
    createAutor
};
