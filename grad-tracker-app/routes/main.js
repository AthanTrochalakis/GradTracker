const express = require('express');
const router = express.Router();

//Home page
router.get('/', (req, res) => {
    res.render('home')
})

router.get('/login', (req, res) => {
    res.render('login')
})

router.get('/graph', (req, res) => {
    res.render('graph')
})

module.exports = router;
