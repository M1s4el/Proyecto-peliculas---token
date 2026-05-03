import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();
const SECRET_KEY = 'clave_segura';

router.post('/login', (req, res) => {
    const { username, password } = req.body;

    //Simulacion de la validacion de usuario
    if (username === 'admin' && password === '123') {
        const user = { id: 1, name: 'Administrador' };
        
        //Genera jsonwebtoken
        const token = jwt.sign(user, SECRET_KEY, { expiresIn: '1h' });
        
        res.json({ message: 'Login exitoso', token });
    } else {
        res.status(401).json({ message: 'Credenciales inválidas' });
    }
});

export default router;