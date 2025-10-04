import jwt from 'jsonwebtoken';

export default function authenticate(req, res, next) {
    try {
        // Intentar obtener el token de diferentes fuentes
        let token = null;
        
        // 1. Verificar header de autorización
        const header = req.headers.authorization;
        if (header && header.startsWith('Bearer ')) {
            token = header.split(' ')[1];
        }
        
        // 2. Verificar cookies
        if (!token && req.cookies?.token) {
            token = req.cookies.token;
        }
        
        // 3. Verificar query params (opcional, para APIs)
        if (!token && req.query?.token) {
            token = req.query.token;
        }

        if (!token) {
            return res.status(401).json({ message: 'No autorizado' });
        }
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = payload.sub;
        req.userRoles = payload.roles || [];
        next();

    } catch (err) {
        return res.status(401).json({ message: 'Token no válido o caducado' });
    }
}
