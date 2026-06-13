import { Router } from 'express';

import {
    obtenerCategorias,
    crearCategoria,
    obtenerCategoriaPorId,
    actualizarCategoria,
    cambiarEstadoCategoria
} from '../controllers/categoriaController.js';


const router = Router();

router.get('/', obtenerCategorias);
router.post('/', crearCategoria);
router.get('/:id', obtenerCategoriaPorId);
router.put('/:id', actualizarCategoria);
router.patch('/:id/estado', cambiarEstadoCategoria);

export default router;