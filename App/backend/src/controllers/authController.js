import UsuarioModel from '../model/usuarioModel.js';
import bcrypt from 'bcrypt';

const login = async (req, res) => {

    try {

        const {
            nombre,
            password
        } = req.body;

        // Validar nombre
        if (!nombre || nombre.trim() === '') {
            return res.status(400).json({
                mensaje: 'El usuario es obligatorio'
            });
        }

        // Validar password
        if (!password || password.trim() === '') {
            return res.status(400).json({
                mensaje: 'La contraseña es obligatoria'
            });
        }

        const usuario =
            await UsuarioModel.buscarPorNombreLogin(
                nombre.trim()
            );

        if (usuario.length === 0) {
            return res.status(400).json({
                mensaje: 'Usuario o contraseña incorrectos'
            });
        }

        // Validar estado
        if (usuario[0].estado !== 'ACTIVO') {
            return res.status(400).json({
                mensaje: 'Usuario inactivo'
            });
        }

        // Comparar password
        const passwordValida =
            await bcrypt.compare(
                password,
                usuario[0].password
            );

        if (!passwordValida) {
            return res.status(400).json({
                mensaje: 'Usuario o contraseña incorrectos'
            });
        }

        res.status(200).json({
            mensaje: 'Login correcto',
            usuario: {
                id_usuario:
                    usuario[0].id_usuario,
                nombre:
                    usuario[0].nombre,
                nombreCompleto:
                    usuario[0].nombreCompleto,
                rol:
                    usuario[0].rol
            }
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al iniciar sesión',
            error: error.message
        });

    }

};

export {
    login
};