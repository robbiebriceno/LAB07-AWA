import authService from '../services/AuthService.js';

class AuthController {

    async signUp(req, res, next) {
        try {
            const payload = req.body;
            // Validar campos requeridos
            const requiredFields = ['email', 'password', 'name', 'lastName', 'phoneNumber', 'birthdate'];
            const missingFields = requiredFields.filter(field => !payload[field]);
            
            if (missingFields.length > 0) {
                return res.status(400).json({ 
                    message: `Los siguientes campos son requeridos: ${missingFields.join(', ')}` 
                });
            }

            // Validar formato de contraseña
            const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[#$%&*@])[A-Za-z\d#$%&*@]{8,}$/;
            if (!passwordRegex.test(payload.password)) {
                return res.status(400).json({ 
                    message: 'La contraseña debe tener al menos 8 caracteres, 1 mayúscula, 1 número y 1 caracter especial (#$%&*@)' 
                });
            }
            
            const user = await authService.signUp(payload);
            return res.status(201).json(user);
        } catch (err) {
            next(err);
        }
    }

    async signIn(req, res, next) {
        try {
            const { email, password } = req.body;
            console.log('Intento de inicio de sesión:', { email });
            
            if (!email || !password) {
                console.log('Faltan credenciales');
                return res.status(400).json({ message: 'El email y password son requeridos' });
            }
            
            const token = await authService.signIn({ email, password });
            console.log('Inicio de sesión exitoso');
            return res.status(200).json(token);
        } catch (err) {
            console.error('Error en signIn:', err.message);
            next(err);
        }
    }
}

export default new AuthController();
