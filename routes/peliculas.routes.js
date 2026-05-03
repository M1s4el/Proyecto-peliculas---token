import express from 'express';
import { obtenerTodas, obtenerPorId, crear, actualizar, eliminar } from '../services/peliculas.service.js';
import verificarToken from '../middlewares/validarJWT.js';

const router = express.Router();

router.use(verificarToken);

router.get('/', async (req, res) => res.json(await obtenerTodas()));

router.get('/:id', async (req, res) => {
    const pelicula = await obtenerPorId(req.params.id);
    pelicula ? res.json(pelicula) : res.status(404).json({ message: 'No encontrada' });
});

router.post('/', async (req, res) => res.status(201).json(await crear(req.body)));

router.put('/:id', async (req, res) => {
    const pelicula = await actualizar(req.params.id, req.body);
    pelicula ? res.json(pelicula) : res.status(404).json({ message: 'No encontrada' });
});

router.delete('/:id', async (req, res) => {
    const exito = await eliminar(req.params.id);
    exito ? res.json({ message: 'Eliminada' }) : res.status(404).json({ message: 'No encontrada' });
});

export default router;