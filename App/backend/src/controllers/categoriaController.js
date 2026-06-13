import CategoriaModel from '../model/categoriaModel.js';

const obtenerCategorias = async (req, res) => {

    try {

        const categorias = await CategoriaModel.obtenerTodas();

        res.status(200).json(categorias);

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al obtener categorías',
            error: error.message
        });

    }

};

const crearCategoria = async (req, res) => {

    try {

        const { nombre } = req.body;

        if (!nombre || nombre.trim() === '') {
            return res.status(400).json({
                mensaje: 'El nombre es obligatorio'
            });
        }

const nombreLimpio = nombre.trim();

const categoriaExistente =
    await CategoriaModel.buscarPorNombre(nombreLimpio);

if (categoriaExistente.length > 0) {
    return res.status(400).json({
        mensaje: 'La categoría ya existe'
    });
}

await CategoriaModel.crear(nombreLimpio);

        res.status(201).json({
            mensaje: 'Categoría creada correctamente'
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al crear categoría',
            error: error.message
        });

    }

};

const obtenerCategoriaPorId = async (req, res) => {

    try {

        const { id } = req.params;

        const categoria =
            await CategoriaModel.obtenerPorId(id);

        if (categoria.length === 0) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        res.status(200).json(categoria[0]);

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al obtener categoría',
            error: error.message
        });

    }

};

const actualizarCategoria = async (req, res) => {

    try {

        const { id } = req.params;
        const { nombre } = req.body;

        const categoria =
            await CategoriaModel.obtenerPorId(id);

        if (categoria.length === 0) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        if (!nombre || nombre.trim() === '') {
            return res.status(400).json({
                mensaje: 'El nombre es obligatorio'
            });
        }

        const nombreLimpio = nombre.trim();

        const categoriaExistente =
            await CategoriaModel.buscarPorNombre(
                nombreLimpio,
                id
            );

        if (categoriaExistente.length > 0) {
            return res.status(400).json({
                mensaje: 'La categoría ya existe'
            });
        }

        await CategoriaModel.actualizar(
            id,
            nombreLimpio
        );

        res.status(200).json({
            mensaje: 'Categoría actualizada correctamente'
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al actualizar categoría',
            error: error.message
        });

    }

};

const cambiarEstadoCategoria = async (req, res) => {

    try {

        const { id } = req.params;
        const { estado } = req.body;

        const categoria =
            await CategoriaModel.obtenerPorId(id);

        if (categoria.length === 0) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        if (!estado) {
            return res.status(400).json({
                mensaje: 'El estado es obligatorio'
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

        await CategoriaModel.actualizarEstado(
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
    obtenerCategorias,
    crearCategoria,
    obtenerCategoriaPorId,
    actualizarCategoria,
    cambiarEstadoCategoria
};