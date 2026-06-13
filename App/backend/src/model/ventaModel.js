import pool from '../config/database.js';

class VentaModel {

    static async obtenerTodas() {

        const [rows] = await pool.query(
            `SELECT
                v.id_venta,
                v.fecha,
                v.nombreCliente,
                v.totalVenta,
                v.id_usuario,
                u.nombreCompleto AS usuario,
                v.created_at,
                v.updated_at
             FROM ventas v
             INNER JOIN usuarios u
                ON v.id_usuario = u.id_usuario
             ORDER BY v.fecha DESC`
        );

        return rows;
    }

    static async obtenerPorId(id) {

        const [rows] = await pool.query(
            `SELECT
                v.id_venta,
                v.fecha,
                v.nombreCliente,
                v.totalVenta,
                v.id_usuario,
                u.nombreCompleto AS usuario,
                v.created_at,
                v.updated_at
             FROM ventas v
             INNER JOIN usuarios u
                ON v.id_usuario = u.id_usuario
             WHERE v.id_venta = ?`,
            [id]
        );

        return rows;
    }

    static async obtenerUsuarioPorId(id) {

        const [rows] = await pool.query(
            `SELECT *
             FROM usuarios
             WHERE id_usuario = ?`,
            [id]
        );

        return rows;
    }

static async obtenerProductoPorId(id) {

    const [rows] = await pool.query(
        `SELECT
            id_producto,
            nombre,
            precioVenta,
            stock,
            estado
         FROM productos
         WHERE id_producto = ?`,
        [id]
    );

    return rows;
}

    static async crearVenta(
        connection,
        nombreCliente,
        totalVenta,
        idUsuario
    ) {

        const [result] = await connection.query(
            `INSERT INTO ventas
            (
                nombreCliente,
                totalVenta,
                id_usuario
            )
            VALUES (?, ?, ?)`,
            [
                nombreCliente,
                totalVenta,
                idUsuario
            ]
        );

        return result;
    }

    static async crearDetalleVenta(
        connection,
        idVenta,
        idProducto,
        cantidad,
        precioUnitario,
        subtotal
    ) {

        const [result] = await connection.query(
            `INSERT INTO detalle_venta
            (
                id_venta,
                id_producto,
                cantidad,
                precioUnitario,
                subtotal
            )
            VALUES (?, ?, ?, ?, ?)`,
            [
                idVenta,
                idProducto,
                cantidad,
                precioUnitario,
                subtotal
            ]
        );

        return result;
    }

    static async actualizarStock(
        connection,
        idProducto,
        nuevoStock
    ) {

        const [result] = await connection.query(
            `UPDATE productos
             SET stock = ?
             WHERE id_producto = ?`,
            [
                nuevoStock,
                idProducto
            ]
        );

        return result;
    }

    static async obtenerDetalleVenta(idVenta) {

        const [rows] = await pool.query(
            `SELECT
                d.id_detalle,
                d.id_producto,
                p.nombre,
                d.cantidad,
                d.precioUnitario,
                d.subtotal
             FROM detalle_venta d
             INNER JOIN productos p
                ON d.id_producto = p.id_producto
             WHERE d.id_venta = ?`,
            [idVenta]
        );

        return rows;
    }

}

export default VentaModel;