import axios from 'axios';

const API_URL =
    'http://localhost:3000/api/productos';

const obtenerProductos = async () => {

    const response =
        await axios.get(API_URL);

    return response.data;

};

const crearProducto = async (datos) => {

    const response =
        await axios.post(
            API_URL,
            datos
        );

    return response.data;

};

const actualizarProducto = async (
    id,
    datos
) => {

    const response =
        await axios.put(
            `${API_URL}/${id}`,
            datos
        );

    return response.data;

};

const cambiarEstado = async (
    id,
    estado
) => {

    const response =
        await axios.patch(
            `${API_URL}/${id}/estado`,
            { estado }
        );

    return response.data;

};

export default {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    cambiarEstado
};