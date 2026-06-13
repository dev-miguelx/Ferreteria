import axios from 'axios';

const API_URL =
    'http://localhost:3000/api/categorias';

const obtenerCategorias = async () => {

    const response =
        await axios.get(API_URL);

    return response.data;

};

const crearCategoria = async (datos) => {

    const response =
        await axios.post(
            API_URL,
            datos
        );

    return response.data;

};

const actualizarCategoria = async (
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
    obtenerCategorias,
    crearCategoria,
    actualizarCategoria,
    cambiarEstado
};