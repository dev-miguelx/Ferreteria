import UsuarioModel from '../model/usuarioModel.js';
import bcrypt from 'bcrypt';

const obtenerUsuarios = async (req, res) => {

    try {

        const usuarios =
            await UsuarioModel.obtenerTodos();

        res.status(200).json(usuarios);

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al obtener usuarios',
            error: error.message
        });

    }

};

const obtenerUsuarioPorId = async (req, res) => {

    try {

        const { id } = req.params;

        const usuario =
            await UsuarioModel.obtenerPorId(id);

        if (usuario.length === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        res.status(200).json(usuario[0]);

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al obtener usuario',
            error: error.message
        });

    }

};

const crearUsuario = async (req, res) => {

    try {

        const {
            nombre,
            nombreCompleto,
            password,
            rol
        } = req.body;

        // Nombre
        if (!nombre || nombre.trim() === '') {
            return res.status(400).json({
                mensaje: 'El nombre de usuario es obligatorio'
            });
        }

        const nombreLimpio =
            nombre.trim();

        // Nombre completo
        if (
            !nombreCompleto ||
            nombreCompleto.trim() === ''
        ) {
            return res.status(400).json({
                mensaje: 'El nombre completo es obligatorio'
            });
        }

        const nombreCompletoLimpio =
            nombreCompleto.trim();

        // Password
        if (!password || password.trim() === '') {
            return res.status(400).json({
                mensaje: 'La contraseña es obligatoria'
            });
        }

        // Rol
        if (
            rol !== 'ADMIN' &&
            rol !== 'EMPLEADO'
        ) {
            return res.status(400).json({
                mensaje: 'Rol inválido'
            });
        }

        // Usuario duplicado
        const usuarioExistente =
            await UsuarioModel.buscarPorNombre(
                nombreLimpio
            );

        if (usuarioExistente.length > 0) {
            return res.status(400).json({
                mensaje: 'El usuario ya existe'
            });
        }

        // Encriptar contraseña
        const passwordHash =
            await bcrypt.hash(password, 10);

        // Crear usuario
        const resultado =
            await UsuarioModel.crear(
                nombreLimpio,
                nombreCompletoLimpio,
                passwordHash,
                rol
            );

        // Obtener usuario creado
        const usuarioCreado =
            await UsuarioModel.obtenerPorId(
                resultado.insertId
            );

        res.status(201).json({
            mensaje: 'Usuario creado correctamente',
            usuario: usuarioCreado[0]
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al crear usuario',
            error: error.message
        });

    }

};

const actualizarUsuario = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            nombre,
            nombreCompleto,
            rol
        } = req.body;

        // Verificar existencia
        const usuario =
            await UsuarioModel.obtenerPorId(id);

        if (usuario.length === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        // Validar nombre
        if (!nombre || nombre.trim() === '') {
            return res.status(400).json({
                mensaje: 'El nombre es obligatorio'
            });
        }

        const nombreLimpio =
            nombre.trim();

        // Validar nombre completo
        if (
            !nombreCompleto ||
            nombreCompleto.trim() === ''
        ) {
            return res.status(400).json({
                mensaje: 'El nombre completo es obligatorio'
            });
        }

        const nombreCompletoLimpio =
            nombreCompleto.trim();

        // Validar rol
        if (
            rol !== 'ADMIN' &&
            rol !== 'EMPLEADO'
        ) {
            return res.status(400).json({
                mensaje: 'Rol inválido'
            });
        }

        // Verificar nombre duplicado
        const usuarioExistente =
            await UsuarioModel.buscarPorNombre(
                nombreLimpio,
                id
            );

        if (usuarioExistente.length > 0) {
            return res.status(400).json({
                mensaje: 'El nombre de usuario ya existe'
            });
        }

        // Actualizar
        await UsuarioModel.actualizar(
            id,
            nombreLimpio,
            nombreCompletoLimpio,
            rol
        );

        const usuarioActualizado =
            await UsuarioModel.obtenerPorId(id);

        res.status(200).json({
            mensaje: 'Usuario actualizado correctamente',
            usuario: usuarioActualizado[0]
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al actualizar usuario',
            error: error.message
        });

    }

};

const cambiarPassword = async (req, res) => {

    try {

        const { id } = req.params;
        const { password } = req.body;

        // Verificar usuario
        const usuario =
            await UsuarioModel.obtenerPorId(id);

        if (usuario.length === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        // Validar password
        if (!password || password.trim() === '') {
            return res.status(400).json({
                mensaje: 'La contraseña es obligatoria'
            });
        }

        // Encriptar
        const passwordHash =
            await bcrypt.hash(password, 10);

        // Actualizar
        await UsuarioModel.actualizarPassword(
            id,
            passwordHash
        );

        res.status(200).json({
            mensaje: 'Contraseña actualizada correctamente'
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al actualizar contraseña',
            error: error.message
        });

    }

};

const cambiarEstadoUsuario = async (req, res) => {

    try {

        const { id } = req.params;
        const { estado } = req.body;

        const usuario =
            await UsuarioModel.obtenerPorId(id);

        if (usuario.length === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        if (
            estado !== 'ACTIVO' &&
            estado !== 'INACTIVO'
        ) {
            return res.status(400).json({
                mensaje: 'Estado inválido'
            });
        }

        await UsuarioModel.actualizarEstado(
            id,
            estado
        );

        res.status(200).json({
            mensaje: 'Estado actualizado correctamente'
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al actualizar estado',
            error: error.message
        });

    }

};

export {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    crearUsuario,
    actualizarUsuario,
    cambiarPassword,
    cambiarEstadoUsuario
};