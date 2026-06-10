const router = require('express').Router();

router.get('/', (req, res) => {
    res.json({ message: 'Autores OK' });
});

module.exports = router;
