import pool from '../config/database.js';

class UsuarioModel {

    static async obtenerTodos() {

        const [rows] = await pool.query(
            `SELECT
                id_usuario,
                nombre,
                nombreCompleto,
                rol,
                estado,
                created_at,
                updated_at
             FROM usuarios
             ORDER BY nombreCompleto ASC`
        );

        return rows;
    }

    static async buscarPorNombre(
        nombre,
        idExcluir = null
    ) {

        let query = `
            SELECT *
            FROM usuarios
            WHERE nombre = ?
        `;

        const params = [nombre];

        if (idExcluir !== null) {
            query += ` AND id_usuario <> ?`;
            params.push(idExcluir);
        }

        const [rows] = await pool.query(
            query,
            params
        );

        return rows;
    }

    static async crear(
        nombre,
        nombreCompleto,
        password,
        rol
    ) {

        const [result] = await pool.query(
            `INSERT INTO usuarios
            (
                nombre,
                nombreCompleto,
                password,
                rol
            )
            VALUES (?, ?, ?, ?)`,
            [
                nombre,
                nombreCompleto,
                password,
                rol
            ]
        );

        return result;
    }

    static async obtenerPorId(id) {

        const [rows] = await pool.query(
            `SELECT
                id_usuario,
                nombre,
                nombreCompleto,
                rol,
                estado,
                created_at,
                updated_at
             FROM usuarios
             WHERE id_usuario = ?`,
            [id]
        );

        return rows;
    }

    static async actualizar(
        id,
        nombre,
        nombreCompleto,
        rol
    ) {

        const [result] = await pool.query(
            `UPDATE usuarios
             SET nombre = ?,
                 nombreCompleto = ?,
                 rol = ?
             WHERE id_usuario = ?`,
            [
                nombre,
                nombreCompleto,
                rol,
                id
            ]
        );

        return result;
    }

    static async actualizarPassword(
        id,
        password
    ) {

        const [result] = await pool.query(
            `UPDATE usuarios
             SET password = ?
             WHERE id_usuario = ?`,
            [
                password,
                id
            ]
        );

        return result;
    }

    static async actualizarEstado(
        id,
        estado
    ) {

        const [result] = await pool.query(
            `UPDATE usuarios
             SET estado = ?
             WHERE id_usuario = ?`,
            [
                estado,
                id
            ]
        );

        return result;
    }

static async buscarPorNombreLogin(nombre) {

    const [rows] = await pool.query(
        `SELECT
            id_usuario,
            nombre,
            nombreCompleto,
            password,
            rol,
            estado
         FROM usuarios
         WHERE nombre = ?`,
        [nombre]
    );

    return rows;
}

}

export default UsuarioModel;