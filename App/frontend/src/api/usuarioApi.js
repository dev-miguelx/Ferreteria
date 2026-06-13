import axios from 'axios';

const API_URL =
    'http://localhost:3000/api/usuarios';

const obtenerUsuarios = async () => {

    const response =
        await axios.get(API_URL);

    return response.data;

};

const crearUsuario = async (datos) => {

    const response =
        await axios.post(
            API_URL,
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

const actualizarUsuario = async (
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


const cambiarPassword = async (
    id,
    password
) => {

    const response =
        await axios.patch(
            `${API_URL}/${id}/password`,
            { password }
        );

    return response.data;

};

export default {
    obtenerUsuarios,
    crearUsuario,
    actualizarUsuario,
    cambiarEstado,
    cambiarPassword
};