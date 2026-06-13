import { Router } from 'express';

import {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    crearUsuario,
    actualizarUsuario,
    cambiarPassword,
    cambiarEstadoUsuario
} from '../controllers/usuarioController.js';

const router = Router();

router.get('/', obtenerUsuarios);
router.get('/:id', obtenerUsuarioPorId);
router.post('/', crearUsuario);
router.put('/:id', actualizarUsuario);
router.patch('/:id/password', cambiarPassword);
router.patch('/:id/estado', cambiarEstadoUsuario);

export default router;