import pool from '../config/database.js';

class ProductoModel {

    static async obtenerTodos() {

        const [rows] = await pool.query(
            `SELECT
                p.id_producto,
                p.nombre,
                p.descripcion,
                p.precioCompra,
                p.precioVenta,
                p.stock,
                p.estado,
                p.created_at,
                p.updated_at,
                c.id_categoria,
                c.nombre AS categoria
            FROM productos p
            INNER JOIN categorias c
                ON p.id_categoria = c.id_categoria
            ORDER BY p.nombre ASC`
        );

        return rows;
    }

    static async buscarPorNombre(nombre, idExcluir = null) {

        let query = `
            SELECT *
            FROM productos
            WHERE nombre = ?
        `;

        const params = [nombre];

        if (idExcluir !== null) {
            query += ` AND id_producto <> ?`;
            params.push(idExcluir);
        }

        const [rows] = await pool.query(query, params);

        return rows;
    }

    static async verificarCategoriaActiva(idCategoria) {

        const [rows] = await pool.query(
            `SELECT *
             FROM categorias
             WHERE id_categoria = ?
             AND estado = 'ACTIVO'`,
            [idCategoria]
        );

        return rows;
    }

    static async crear(
        nombre,
        descripcion,
        precioCompra,
        precioVenta,
        idCategoria,
        stock
    ) {

        const [result] = await pool.query(
            `INSERT INTO productos
            (
                nombre,
                descripcion,
                precioCompra,
                precioVenta,
                id_categoria,
                stock
            )
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                nombre,
                descripcion,
                precioCompra,
                precioVenta,
                idCategoria,
                stock
            ]
        );

        return result;
    }

    static async obtenerPorId(id) {

        const [rows] = await pool.query(
            `SELECT
                p.id_producto,
                p.nombre,
                p.descripcion,
                p.precioCompra,
                p.precioVenta,
                p.stock,
                p.estado,
                p.created_at,
                p.updated_at,
                c.id_categoria,
                c.nombre AS categoria
            FROM productos p
            INNER JOIN categorias c
                ON p.id_categoria = c.id_categoria
            WHERE p.id_producto = ?`,
            [id]
        );

        return rows;
    }

    static async actualizar(
        id,
        nombre,
        descripcion,
        precioCompra,
        precioVenta,
        idCategoria,
        stock
    ) {

        const [result] = await pool.query(
            `UPDATE productos
             SET nombre = ?,
                 descripcion = ?,
                 precioCompra = ?,
                 precioVenta = ?,
                 id_categoria = ?,
                 stock = ?
             WHERE id_producto = ?`,
            [
                nombre,
                descripcion,
                precioCompra,
                precioVenta,
                idCategoria,
                stock,
                id
            ]
        );

        return result;
    }

    static async actualizarEstado(id, estado) {

        const [result] = await pool.query(
            `UPDATE productos
             SET estado = ?
             WHERE id_producto = ?`,
            [estado, id]
        );

        return result;
    }

}

export default ProductoModel;