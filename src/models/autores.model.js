const pool = require('../config/db');


// Obtener todos los autores
const getAll = () => {
    return pool.query('SELECT * FROM autores');
};

// Obtener un autor por ID
const getById = (autorId) => {
    return pool.query('SELECT * FROM autores WHERE id = ?', [autorId]);
};

// Crear un autor nuevo
const create = ({ nombre, email, imagen }) => {
    return pool.query(
        'INSERT INTO autores (nombre, email, imagen) VALUES (?, ?, ?)',
        [nombre, email, imagen]
    );
};

module.exports = {
    getAll,
    getById,
    create
};
