<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import authApi from '../api/authApi.js';

const router = useRouter();

const nombre = ref('');
const password = ref('');
const error = ref('');

const iniciarSesion = async () => {

    try {

        error.value = '';

        const response =
            await authApi.login({
                nombre: nombre.value,
                password: password.value
            });

        localStorage.setItem(
            'usuario',
            JSON.stringify(response.usuario)
        );

        router.push('/dashboard');

    } catch (err) {

        error.value =
            err.response?.data?.mensaje ||
            'Error al iniciar sesión';

    }

};
</script>

<template>

    <div>

        <h1>Login</h1>

        <div>

            <input
                v-model="nombre"
                placeholder="Usuario"
            >

        </div>

        <br>

        <div>

            <input
                v-model="password"
                type="password"
                placeholder="Contraseña"
            >

        </div>

        <br>

        <button
            @click="iniciarSesion"
        >
            Ingresar
        </button>

        <p v-if="error">
            {{ error }}
        </p>

    </div>

</template>
<style scoped>

div:first-child {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    background: #f2f2f2;
    overflow: hidden;
}

/* Fondo diagonal */
div:first-child::before {
    content: '';
    position: absolute;
    bottom: -250px;
    left: -200px;
    width: 150%;
    height: 70%;
    background: linear-gradient(
        90deg,
        #5b8df7,
        #9d82f2
    );
    transform: rotate(-35deg);
    z-index: 0;
}

/* Tarjeta */
div:first-child > * {
    position: relative;
    z-index: 1;
}

h1 {
    margin-top: 70px;
    margin-bottom: 40px;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 2.5rem;
    color: #111827;
}

/* Contenedor blanco */
div:first-child {
    gap: 20px;
}

input {
    width: 320px;
    padding: 18px 24px;
    border: none;
    outline: none;
    border-radius: 20px;
    background: #f8f8f8;
    font-size: 1rem;
    box-shadow:
        0 8px 20px rgba(0, 0, 0, 0.08);
}

input::placeholder {
    color: #444;
}

input:focus {
    box-shadow:
        0 8px 20px rgba(123, 97, 255, 0.25);
}

/* Botón */
button {
    margin-top: 20px;
    width: 160px;
    padding: 14px;
    border: none;
    border-radius: 30px;
    background: linear-gradient(
        90deg,
        #b58ae9,
        #a57ee6
    );
    color: white;
    font-size: 1rem;
    font-weight: bold;
    letter-spacing: 1px;
    cursor: pointer;
    box-shadow:
        0 8px 18px rgba(181, 138, 233, 0.6);
    transition: 0.3s;
}

button:hover {
    transform: translateY(-2px);
}

p {
    color: #dc2626;
    font-weight: 600;
}

/* Tarjeta blanca simulada */
div:first-child {
    justify-content: flex-start;
}

div:first-child::after {
    content: '';
    position: absolute;
    width: 420px;
    height: 650px;
    background: white;
    top: 35px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: 25px;
    box-shadow:
        0 10px 30px rgba(0, 0, 0, 0.15);
    z-index: 0;
}

</style>