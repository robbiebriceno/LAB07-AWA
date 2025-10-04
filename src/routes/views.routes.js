import express from 'express';
import jwt from 'jsonwebtoken';
const router = express.Router();

// Middleware para verificar el token JWT
const checkAuth = (req, res, next) => {
    // Intentar obtener el token de diferentes fuentes
    let token = req.headers.authorization?.split(' ')[1] ||
                req.cookies?.token ||
                req.query?.token;

    if (!token) {
        return res.redirect('/signin');
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.redirect('/signin');
    }
};

// Middleware para verificar rol de admin
const checkAdmin = (req, res, next) => {
    if (!req.user || !req.user.roles.includes('admin')) {
        return res.redirect('/403');
    }
    next();
};

// Rutas públicas
router.get('/', (req, res) => {
    res.redirect('/signin');
});

router.get('/signin', (req, res) => {
    res.render('signin', { title: 'Iniciar Sesión', user: null });
});

router.get('/signup', (req, res) => {
    res.render('signup', { title: 'Registro', user: null });
});

// Rutas protegidas
router.get('/profile', checkAuth, (req, res) => {
    res.render('profile', { title: 'Mi Perfil', user: req.user });
});

router.get('/dashboard', checkAuth, (req, res) => {
    res.render('dashboard', { title: 'Dashboard', user: req.user });
});

router.get('/admin/dashboard', checkAuth, checkAdmin, (req, res) => {
    res.render('admin-dashboard', { title: 'Dashboard Admin', user: req.user });
});

// Páginas de error
router.get('/403', (req, res) => {
    res.status(403).render('403', { title: 'Acceso Denegado', user: null });
});

router.get('*', (req, res) => {
    res.status(404).render('404', { title: 'Página No Encontrada', user: null });
});

export default router;