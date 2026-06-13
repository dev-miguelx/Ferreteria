import { Router } from 'express';
import {
    obtenerProductos,
    crearProducto,
    obtenerProductoPorId,
    actualizarProducto,
    cambiarEstadoProducto
} from '../controllers/productoController.js';

const router = Router();

router.get('/', obtenerProductos);
router.post('/', crearProducto);
router.get('/:id', obtenerProductoPorId);
router.put('/:id', actualizarProducto);
router.patch('/:id/estado', cambiarEstadoProducto);

export default router;