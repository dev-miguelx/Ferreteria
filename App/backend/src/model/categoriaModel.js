import pool from '../config/database.js';

class CategoriaModel {

    static async obtenerTodas() {

        const [rows] = await pool.query(
            `SELECT *
             FROM categorias
             ORDER BY nombre ASC`
        );

        return rows;
    }

    static async buscarPorNombre(nombre, idExcluir = null) {

        let query = `
            SELECT *
            FROM categorias
            WHERE nombre = ?
            AND estado = 'ACTIVO'
        `;

        const params = [nombre];

        if (idExcluir !== null) {
            query += ` AND id_categoria <> ?`;
            params.push(idExcluir);
        }

        const [rows] = await pool.query(
            query,
            params
        );

        return rows;
    }

    static async crear(nombre) {

        const [result] = await pool.query(
            `INSERT INTO categorias(nombre)
             VALUES(?)`,
            [nombre]
        );

        return result;
    }

    static async obtenerPorId(id) {

        const [rows] = await pool.query(
            `SELECT *
             FROM categorias
             WHERE id_categoria = ?`,
            [id]
        );

        return rows;
    }

    static async actualizar(id, nombre) {

        const [result] = await pool.query(
            `UPDATE categorias
             SET nombre = ?
             WHERE id_categoria = ?`,
            [nombre, id]
        );

        return result;
    }

    static async actualizarEstado(id, estado) {

        const [result] = await pool.query(
            `UPDATE categorias
             SET estado = ?
             WHERE id_categoria = ?`,
            [estado, id]
        );

        return result;
    }

}

export default CategoriaModel;