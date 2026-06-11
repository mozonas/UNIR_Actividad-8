const router = require('express').Router();
const {
    getPosts,
    getPostById,
    createPost,
    getPostsByAutor
} = require('../../controllers/posts.controller');

// GET /api/posts
router.get('/', getPosts);

// GET /api/posts/:id
router.get('/:id', getPostById);

// POST /api/posts
router.post('/', createPost);

// GET /api/posts/autor/:id
router.get('/autor/:id', getPostsByAutor);

module.exports = router;
