const express = require('express');
const router = express.Router();

//Home page
router.get('/', (req, res) => {
    res.redirect('/login')
})

router.get('/login', (req, res) => {
    res.render('login', { error: null })
})

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const match = req.db.checkLogin(String(username), String(password));
    if (!match) {
        return res.status(401).render('login', { error: 'Incorrect email or password' });
    }
    const student = req.db.getStudent(match.studentID);
    res.render('graph', { student: student })
})

router.get('/graph', (req, res) => {
    res.redirect('/login');
})

module.exports = router;
