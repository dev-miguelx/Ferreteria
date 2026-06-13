import VentaModel from '../model/ventaModel.js';
import pool from '../config/database.js';

const obtenerVentas = async (req, res) => {

    try {

        const ventas =
            await VentaModel.obtenerTodas();

        res.status(200).json(ventas);

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al obtener ventas',
            error: error.message
        });

    }

};

const obtenerVentaPorId = async (req, res) => {

    try {

        const { id } = req.params;

        const venta =
            await VentaModel.obtenerPorId(id);

        if (venta.length === 0) {
            return res.status(404).json({
                mensaje: 'Venta no encontrada'
            });
        }

        const detalle =
            await VentaModel.obtenerDetalleVenta(id);

        res.status(200).json({
            ...venta[0],
            detalle
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al obtener venta',
            error: error.message
        });

    }

};

// Implementar metodo crearVenta

const crearVenta = async (req, res) => {

    let connection;

    try {

        const {
            id_usuario,
            nombreCliente,
            productos
        } = req.body;

        // Validar usuario
        if (
            id_usuario === undefined ||
            id_usuario === null
        ) {
            return res.status(400).json({
                mensaje: 'El usuario es obligatorio'
            });
        }

        const usuario =
            await VentaModel.obtenerUsuarioPorId(
                id_usuario
            );

        if (usuario.length === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        if (usuario[0].estado !== 'ACTIVO') {
            return res.status(400).json({
                mensaje: 'El usuario está inactivo'
            });
        }

        // Validar productos
        if (!Array.isArray(productos)) {
            return res.status(400).json({
                mensaje: 'Los productos deben ser un arreglo'
            });
        }

        if (productos.length === 0) {
            return res.status(400).json({
                mensaje: 'Debe agregar al menos un producto'
            });
        }

        // Validar productos duplicados
        const productosUnicos = new Set();

        for (const item of productos) {

            if (
                productosUnicos.has(
                    item.id_producto
                )
            ) {
                return res.status(400).json({
                    mensaje:
                        'No se permiten productos repetidos'
                });
            }

            productosUnicos.add(
                item.id_producto
            );

        }

        // Iniciar transacción
        connection =
            await pool.getConnection();

        await connection.beginTransaction();

        let totalVenta = 0;

        const detallesVenta = [];

        // Procesar productos
        for (const item of productos) {

            const {
                id_producto,
                cantidad
            } = item;

            // Validar cantidad
            if (
                cantidad === undefined ||
                cantidad === null
            ) {
                throw new Error(
                    'La cantidad es obligatoria'
                );
            }

            const cantidadNumero =
                Number(cantidad);

            if (
                isNaN(cantidadNumero) ||
                cantidadNumero <= 0
            ) {
                throw new Error(
                    'Cantidad inválida'
                );
            }

            // Validar máximo 2 decimales
            if (
                !/^\d+(\.\d{1,2})?$/.test(
                    cantidad.toString()
                )
            ) {
                throw new Error(
                    'La cantidad solo permite hasta 2 decimales'
                );
            }

            // Buscar producto
            const producto =
                await VentaModel.obtenerProductoPorId(
                    id_producto
                );

            if (producto.length === 0) {
                throw new Error(
                    `Producto ${id_producto} no encontrado`
                );
            }

            // Validar estado
            if (
                producto[0].estado !== 'ACTIVO'
            ) {
                throw new Error(
                    `El producto ${producto[0].nombre} está inactivo`
                );
            }

            // Validar stock
            if (
                cantidadNumero >
                Number(producto[0].stock)
            ) {
                throw new Error(
                    `Stock insuficiente para el producto ${producto[0].nombre}`
                );
            }

            const precioUnitario =
                Number(
                    producto[0].precioVenta
                );

            const subtotal =
                Number(
                    (
                        cantidadNumero *
                        precioUnitario
                    ).toFixed(2)
                );

            totalVenta += subtotal;

            detallesVenta.push({
                id_producto,
                cantidad: cantidadNumero,
                precioUnitario,
                subtotal,
                stockActual:
                    Number(producto[0].stock)
            });

        }

        totalVenta =
            Number(totalVenta.toFixed(2));

        // Crear venta
        const ventaCreada =
            await VentaModel.crearVenta(
                connection,
                nombreCliente?.trim() || null,
                totalVenta,
                id_usuario
            );

        const idVenta =
            ventaCreada.insertId;

        // Crear detalle y actualizar stock
        for (const detalle of detallesVenta) {

            await VentaModel.crearDetalleVenta(
                connection,
                idVenta,
                detalle.id_producto,
                detalle.cantidad,
                detalle.precioUnitario,
                detalle.subtotal
            );

            const nuevoStock =
                Number(
                    (
                        detalle.stockActual -
                        detalle.cantidad
                    ).toFixed(2)
                );

            await VentaModel.actualizarStock(
                connection,
                detalle.id_producto,
                nuevoStock
            );

        }

        // Confirmar transacción
        await connection.commit();
        connection.release();

        // Obtener venta creada
        const venta =
            await VentaModel.obtenerPorId(
                idVenta
            );

        const detalleVenta =
            await VentaModel.obtenerDetalleVenta(
                idVenta
            );

        res.status(201).json({
            mensaje:
                'Venta creada correctamente',
            venta: {
                ...venta[0],
                detalle: detalleVenta
            }
        });

    } catch (error) {

        if (connection) {
            await connection.rollback();
            connection.release();
        }

        res.status(500).json({
            mensaje: 'Error al crear venta',
            error: error.message
        });

    }

};


export {
    obtenerVentas,
    obtenerVentaPorId,
    crearVenta
};