import axios from 'axios';

const API_URL =
    'http://localhost:3000/api/ventas';

const obtenerVentas = async () => {

    const response =
        await axios.get(API_URL);

    return response.data;

};

const obtenerVentaPorId = async (id) => {

    const response =
        await axios.get(
            `${API_URL}/${id}`
        );

    return response.data;

};

const crearVenta = async (datos) => {

    const response =
        await axios.post(
            API_URL,
            datos
        );

    return response.data;

};

export default {
    obtenerVentas,
    obtenerVentaPorId,
    crearVenta
};