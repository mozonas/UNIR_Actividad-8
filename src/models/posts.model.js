const pool = require('../config/db');

// Obtener todos los posts con datos del autor
const getAll = () => {
    const sql = `
        SELECT p.*, a.nombre AS autor_nombre, a.email AS autor_email, a.imagen AS autor_imagen
        FROM posts p
        JOIN autores a ON p.autor_id = a.id
    `;
    return pool.query(sql);
};

// Obtener un post por ID
const getById = (postId) => {
    const sql = `
        SELECT p.*, a.nombre AS autor_nombre, a.email AS autor_email, a.imagen AS autor_imagen
        FROM posts p
        JOIN autores a ON p.autor_id = a.id
        WHERE p.id = ?
    `;
    return pool.query(sql, [postId]);
};

// Crear un post
const create = ({ titulo, descripcion, fecha_creacion, categoria, autor_id }) => {
    const sql = `
        INSERT INTO posts (titulo, descripcion, fecha_creacion, categoria, autor_id)
        VALUES (?, ?, ?, ?, ?)
    `;
    return pool.query(sql, [titulo, descripcion, fecha_creacion, categoria, autor_id]);
};

// Obtener posts de un autor concreto
const getByAutor = (autorId) => {
    const sql = `
        SELECT p.*, a.nombre AS autor_nombre, a.email AS autor_email, a.imagen AS autor_imagen
        FROM posts p
        JOIN autores a ON p.autor_id = a.id
        WHERE autor_id = ?
    `;
    return pool.query(sql, [autorId]);
};

module.exports = {
    getAll,
    getById,
    create,
    getByAutor
};
