import axios from 'axios';

const login = async (datos) => {

    const response = await axios.post(
        'http://localhost:3000/api/login',
        datos
    );

    return response.data;
};

export default {
    login
};