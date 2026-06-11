const Post = require('../models/posts.model');

// GET /api/posts
const getPosts = async (req, res) => {
    try {
        const [rows] = await Post.getAll();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/posts/:id
const getPostById = async (req, res) => {
    try {
        const [rows] = await Post.getById(req.params.id);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Post no encontrado' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST /api/posts
const createPost = async (req, res) => {
    try {
        const { titulo, descripcion, fecha_creacion, categoria, autor_id } = req.body;
        const [result] = await Post.create({ titulo, descripcion, fecha_creacion, categoria, autor_id });

        res.status(201).json({
            id: result.insertId,
            titulo,
            descripcion,
            fecha_creacion,
            categoria,
            autor_id
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/posts/autor/:id
const getPostsByAutor = async (req, res) => {
    try {
        const [rows] = await Post.getByAutor(req.params.id);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getPosts,
    getPostById,
    createPost,
    getPostsByAutor
};
