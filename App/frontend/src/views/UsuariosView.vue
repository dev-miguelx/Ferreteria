<script setup>
import { ref, onMounted } from 'vue';
import usuarioApi from '../api/usuarioApi.js';

const usuarios = ref([]);
const cargando = ref(true);
const error = ref('');
const nombre = ref('');
const nombreCompleto = ref('');
const password = ref('');
const rol = ref('EMPLEADO');
const modoEdicion = ref(false);
const usuarioEditando = ref(null);
const modoPassword = ref(false);
const nuevaPassword = ref('');

const cargarUsuarios = async () => {

    try {

        const data =
            await usuarioApi.obtenerUsuarios();

        usuarios.value = data;

    } catch (err) {

        error.value =
            'Error al cargar usuarios';

        console.error(err);

    } finally {

        cargando.value = false;

    }

};

const abrirCambioPassword = (
    usuario
) => {

    usuarioEditando.value =
        usuario.id_usuario;

    nuevaPassword.value = '';

    modoPassword.value = true;

};

const guardarPassword = async () => {

    try {

        await usuarioApi.cambiarPassword(
            usuarioEditando.value,
            nuevaPassword.value
        );

        alert(
            'Contraseña actualizada correctamente'
        );

        nuevaPassword.value = '';

        modoPassword.value = false;

    } catch (error) {

        alert(
            error.response?.data?.mensaje ||
            'Error al actualizar contraseña'
        );

    }

};

const guardarUsuario = async () => {

    try {

        if (modoEdicion.value) {

            await usuarioApi.actualizarUsuario(
                usuarioEditando.value,
                {
                    nombre: nombre.value,
                    nombreCompleto:
                        nombreCompleto.value,
                    rol: rol.value
                }
            );

            alert(
                'Usuario actualizado correctamente'
            );

            cancelarEdicion();

        } else {

            await usuarioApi.crearUsuario({

                nombre: nombre.value,
                nombreCompleto:
                    nombreCompleto.value,
                password: password.value,
                rol: rol.value

            });

            nombre.value = '';
            nombreCompleto.value = '';
            password.value = '';
            rol.value = 'EMPLEADO';

            alert(
                'Usuario creado correctamente'
            );

        }

        await cargarUsuarios();

    } catch (error) {

        alert(
            error.response?.data?.mensaje ||
            'Error al guardar usuario'
        );

    }

};
const cambiarEstadoUsuario = async (
    usuario
) => {

    try {

        const nuevoEstado =
            usuario.estado === 'ACTIVO'
                ? 'INACTIVO'
                : 'ACTIVO';

        await usuarioApi.cambiarEstado(
            usuario.id_usuario,
            nuevoEstado
        );

        await cargarUsuarios();

    } catch (error) {

        alert(
            error.response?.data?.mensaje ||
            'Error al cambiar estado'
        );

    }

};

const cargarUsuario = (usuario) => {

    usuarioEditando.value =
        usuario.id_usuario;

    nombre.value =
        usuario.nombre;

    nombreCompleto.value =
        usuario.nombreCompleto;

    rol.value =
        usuario.rol;

    password.value = '';

    modoEdicion.value = true;

};

const cancelarEdicion = () => {

    usuarioEditando.value = null;

    nombre.value = '';

    nombreCompleto.value = '';

    password.value = '';

    nuevaPassword.value = '';

    rol.value = 'EMPLEADO';

    modoEdicion.value = false;

    modoPassword.value = false;

};

onMounted(() => {
    cargarUsuarios();
});
</script>

<template>
    <router-link to="/dashboard">
    Volver al Dashboard
</router-link>

    <h1>Usuarios</h1>

    <p v-if="cargando">
        Cargando usuarios...
    </p>

    <p v-if="error">
        {{ error }}
    </p>
    <hr>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">  
<h2 class="text-xl font-bold text-slate-700 mb-6 text-center">Nuevo Usuario</h2>

<div>
    <p>Nombre Usuario</p>
    <input
        v-model="nombre"
        placeholder="Usuario"
    />

</div>
<div>
    <p>Nombre Completo</p>
    <input
        v-model="nombreCompleto"
        placeholder="Nombre completo"
    />
</div>
<div>
    <p>Contraseña</p>
<div v-if="!modoEdicion">
    <input
        v-model="password"
        type="password"
        placeholder="Contraseña"
    />

</div>

</div>

<br>

<div>

    <select v-model="rol">

        <option value="ADMIN">
            ADMIN
        </option>

        <option value="EMPLEADO">
            EMPLEADO
        </option>

    </select>

</div>

<br>

<button class="btng"
    @click="guardarUsuario"
>
    {{
        modoEdicion
            ? 'Actualizar Usuario'
            : 'Guardar Usuario'
    }}
</button>
<button
    v-if="modoEdicion"
    @click="cancelarEdicion"
>
    Cancelar
</button>
</div>

<div v-if="modoPassword">

    <h2>
        Cambiar Contraseña
    </h2>

    <input
        v-model="nuevaPassword"
        type="password"
        placeholder="Nueva contraseña"
    />

    <br><br>

    <button
        @click="guardarPassword"
    >
        Guardar Contraseña
    </button>

    <button
        @click="cancelarEdicion"
    >
        Cancelar
    </button>

</div>

<hr>

    <table class="tabla"
        v-if="!cargando && usuarios.length > 0"
        border="1"
        cellpadding="5"
    >

        <thead>

            <tr>
                <th>ID</th>
                <th>Usuario</th>
                <th>Nombre Completo</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>

        </thead>

        <tbody>

            <tr
                v-for="usuario in usuarios"
                :key="usuario.id_usuario"
            >

                <td>
                    {{ usuario.id_usuario }}
                </td>

                <td>
                    {{ usuario.nombre }}
                </td>

                <td>
                    {{ usuario.nombreCompleto }}
                </td>

                <td>
                    {{ usuario.rol }}
                </td>

                <td>
                    {{ usuario.estado }}
                </td>
<td>

    <button
        @click="cargarUsuario(usuario)"
    >
        Editar
    </button>
        <button
        @click="
            abrirCambioPassword(
                usuario
            )
        "
    >
        Password
    </button>

    <button
        @click="cambiarEstadoUsuario(usuario)"
    >
        {{
            usuario.estado === 'ACTIVO'
                ? 'Inactivar'
                : 'Activar'
        }}
    </button>
    

</td>

            </tr>

        </tbody>

    </table>

</template>
<style scoped>

h1 {
    color: #1e3a8a;
    font-size: 2.2rem;
    margin-bottom: 10px;
}


input,
select {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 0.95rem;
    transition: .3s;
}

input:focus,
select:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 4px 13px;
    border-radius: 7px;
    cursor: pointer;
    margin-right: 10px;
    transition: .3s;
    font-weight: 500;
}

table {
    width: 100%;
    border-collapse: collapse;
}

thead {
    background: #2563eb;
    color: white;
}

th,
td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #e2e8f0;
}

tbody tr:hover {
    background: #f8fafc;
}

hr {
    border: none;
    height: 1px;
    background: #cbd5e1;
    margin: 10px 0;
}


a {
    display: inline-block;
    text-decoration: none;
    background: #475569;
    color: white;
    padding: 10px 16px;
    border-radius: 8px;
    margin-bottom: 20px;
    transition: .3s;
}

a:hover {
    background: #334155;
}

</style>