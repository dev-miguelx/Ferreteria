import ProductoModel from '../model/productoModel.js';

const obtenerProductos = async (req, res) => {

    try {

        const productos = await ProductoModel.obtenerTodos();

        res.status(200).json(productos);

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al obtener productos',
            error: error.message
        });

    }

};


const crearProducto = async (req, res) => {

    try {

        const {
            nombre,
            descripcion,
            precioCompra,
            precioVenta,
            id_categoria,
            stock
        } = req.body;

        // Validar nombre
        if (!nombre || nombre.trim() === '') {
            return res.status(400).json({
                mensaje: 'El nombre es obligatorio'
            });
        }

        const nombreLimpio = nombre.trim();

        // Validar producto duplicado
        const productoExistente =
            await ProductoModel.buscarPorNombre(nombreLimpio);

        if (productoExistente.length > 0) {
            return res.status(400).json({
                mensaje: 'El producto ya existe'
            });
        }

        // Limpiar descripción
        const descripcionLimpia =
            descripcion && descripcion.trim() !== ''
                ? descripcion.trim()
                : null;

        // Validar precio compra
if (
    precioCompra === undefined ||
    isNaN(precioCompra) ||
    Number(precioCompra) < 0
) {
            return res.status(400).json({
                mensaje: 'El precio de compra debe ser mayor o igual a 0'
            });
        }

        // Validar precio venta
        if (
            precioVenta === undefined ||
            precioVenta < 0
        ) {
            return res.status(400).json({
                mensaje: 'El precio de venta debe ser mayor o igual a 0'
            });
        }

        // Validar stock
        if (
            stock === undefined ||
            stock < 0
        ) {
            return res.status(400).json({
                mensaje: 'El stock debe ser mayor o igual a 0'
            });
        }

        // Validar categoría
        if (
             id_categoria === undefined ||
            id_categoria === null) {
            return res.status(400).json({
                mensaje: 'La categoría es obligatoria'
            });
        }

        const categoria =
            await ProductoModel.verificarCategoriaActiva(
                id_categoria
            );

        if (categoria.length === 0) {
            return res.status(400).json({
                mensaje: 'La categoría no existe o está inactiva'
            });
        }

        // Crear producto
        const resultado =
            await ProductoModel.crear(
                nombreLimpio,
                descripcionLimpia,
                precioCompra,
                precioVenta,
                id_categoria,
                stock
            );

        // Obtener producto creado
        const productoCreado =
            await ProductoModel.obtenerPorId(
                resultado.insertId
            );

        res.status(201).json({
            mensaje: 'Producto creado correctamente',
            producto: productoCreado[0]
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al crear producto',
            error: error.message
        });

    }

};

const obtenerProductoPorId = async (req, res) => {

    try {

        const { id } = req.params;

        const producto =
            await ProductoModel.obtenerPorId(id);

        if (producto.length === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json(producto[0]);

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al obtener producto',
            error: error.message
        });

    }

};

const actualizarProducto = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            nombre,
            descripcion,
            precioCompra,
            precioVenta,
            id_categoria,
            stock
        } = req.body;

        // Verificar que exista
        const productoExistente =
            await ProductoModel.obtenerPorId(id);

        if (productoExistente.length === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        // Validar nombre
        if (!nombre || nombre.trim() === '') {
            return res.status(400).json({
                mensaje: 'El nombre es obligatorio'
            });
        }

        const nombreLimpio = nombre.trim();

        // Validar nombre duplicado
        const productoDuplicado =
            await ProductoModel.buscarPorNombre(
                nombreLimpio,
                id
            );

        if (productoDuplicado.length > 0) {
            return res.status(400).json({
                mensaje: 'El producto ya existe'
            });
        }

        // Limpiar descripción
        const descripcionLimpia =
            descripcion && descripcion.trim() !== ''
                ? descripcion.trim()
                : null;

        // Validar precio compra
        if (
            precioCompra === undefined ||
            precioCompra < 0
        ) {
            return res.status(400).json({
                mensaje: 'El precio de compra debe ser mayor o igual a 0'
            });
        }

        // Validar precio venta
        if (
            precioVenta === undefined ||
            precioVenta < 0
        ) {
            return res.status(400).json({
                mensaje: 'El precio de venta debe ser mayor o igual a 0'
            });
        }

        // Validar stock
        if (
            stock === undefined ||
            stock < 0
        ) {
            return res.status(400).json({
                mensaje: 'El stock debe ser mayor o igual a 0'
            });
        }

        // Validar categoría
        if (
            id_categoria === undefined ||
            id_categoria === null
        ) {
            return res.status(400).json({
                mensaje: 'La categoría es obligatoria'
            });
        }

        const categoria =
            await ProductoModel.verificarCategoriaActiva(
                id_categoria
            );

        if (categoria.length === 0) {
            return res.status(400).json({
                mensaje: 'La categoría no existe o está inactiva'
            });
        }

        // Actualizar producto
        await ProductoModel.actualizar(
            id,
            nombreLimpio,
            descripcionLimpia,
            precioCompra,
            precioVenta,
            id_categoria,
            stock
        );

        // Obtener producto actualizado
        const productoActualizado =
            await ProductoModel.obtenerPorId(id);

        res.status(200).json({
            mensaje: 'Producto actualizado correctamente',
            producto: productoActualizado[0]
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al actualizar producto',
            error: error.message
        });

    }

};

const cambiarEstadoProducto = async (req, res) => {

    try {

        const { id } = req.params;
        const { estado } = req.body;

        const producto =
            await ProductoModel.obtenerPorId(id);

        if (producto.length === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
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

        await ProductoModel.actualizarEstado(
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
    obtenerProductos,
    crearProducto,
    obtenerProductoPorId,
    actualizarProducto,
    cambiarEstadoProducto
};
