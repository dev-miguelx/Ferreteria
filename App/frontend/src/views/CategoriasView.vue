<script setup>
import { ref, onMounted } from 'vue';
import categoriaApi from '../api/categoriaApi.js';

const categorias = ref([]);
const cargando = ref(true);
const error = ref('');

const nombre = ref('');

const modoEdicion = ref(false);
const categoriaEditando = ref(null);

const cargarCategorias = async () => {

    try {

        const data =
            await categoriaApi.obtenerCategorias();

        categorias.value = data;

    } catch (err) {

        error.value =
            'Error al cargar categorías';

        console.error(err);

    } finally {

        cargando.value = false;

    }

};

const guardarCategoria = async () => {

    try {

        if (modoEdicion.value) {

            await categoriaApi.actualizarCategoria(
                categoriaEditando.value,
                {
                    nombre: nombre.value
                }
            );

            alert(
                'Categoría actualizada correctamente'
            );

            cancelarEdicion();

        } else {

            await categoriaApi.crearCategoria({
                nombre: nombre.value
            });

            nombre.value = '';

            alert(
                'Categoría creada correctamente'
            );

        }

        await cargarCategorias();

    } catch (error) {

        alert(
            error.response?.data?.mensaje ||
            'Error al guardar categoría'
        );

    }

};

const cargarCategoria = (
    categoria
) => {

    categoriaEditando.value =
        categoria.id_categoria;

    nombre.value =
        categoria.nombre;

    modoEdicion.value = true;

};

const cancelarEdicion = () => {

    categoriaEditando.value = null;

    nombre.value = '';

    modoEdicion.value = false;

};

const cambiarEstadoCategoria = async (
    categoria
) => {

    try {

        const nuevoEstado =
            categoria.estado === 'ACTIVO'
                ? 'INACTIVO'
                : 'ACTIVO';

        await categoriaApi.cambiarEstado(
            categoria.id_categoria,
            nuevoEstado
        );

        await cargarCategorias();

    } catch (error) {

        alert(
            error.response?.data?.mensaje ||
            'Error al cambiar estado'
        );

    }

};

onMounted(() => {
    cargarCategorias();
});
</script>

<template>
<router-link to="/dashboard">
    Volver al Dashboard
</router-link>
<div class="categorias-container">
    <h1>Categorías</h1>

    <p v-if="cargando">
        Cargando categorías...
    </p>

    <p v-if="error">
        {{ error }}
    </p>

    <hr>

    <h2>
        {{
            modoEdicion
                ? 'Editar Categoría'
                : 'Nueva Categoría'
        }}
    </h2>

    <div>

        <input
            v-model="nombre"
            placeholder="Nombre de categoría"
        />

    </div>

    <br>

    <button
        @click="guardarCategoria"
    >
        {{
            modoEdicion
                ? 'Actualizar Categoría'
                : 'Guardar Categoría'
        }}
    </button>

    <button
        v-if="modoEdicion"
        @click="cancelarEdicion"
    >
        Cancelar
    </button>

    <hr>

    <table
        v-if="
            !cargando &&
            categorias.length > 0
        "
        border="1"
        cellpadding="5"
    >

        <thead>

            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>

        </thead>

        <tbody>

            <tr
                v-for="categoria in categorias"
                :key="categoria.id_categoria"
            >

                <td>
                    {{ categoria.id_categoria }}
                </td>

                <td>
                    {{ categoria.nombre }}
                </td>

                <td>
                    {{ categoria.estado }}
                </td>

                <td>

                    <button
                        @click="
                            cargarCategoria(
                                categoria
                            )
                        "
                    >
                        Editar
                    </button>

                    <button
                        @click="
                            cambiarEstadoCategoria(
                                categoria
                            )
                        "
                    >
                        {{
                            categoria.estado === 'ACTIVO'
                                ? 'Inactivar'
                                : 'Activar'
                        }}
                    </button>

                </td>

            </tr>

        </tbody>
    </table>
</div>
</template>
<style scoped>
h1 {
    color: #1e3a8a;
    font-size: 2.2rem;
    margin-bottom: 10px;
}

h2 {
    color: #334155;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid #e2e8f0;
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

.categorias-container {
    display: grid;
    grid-template-columns: 350px 1fr;
    gap: 25px;
    margin-top: 20px;
}

.formulario {
    background: white;
    padding: 25px;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(0,0,0,.08);
    height: fit-content;
}

.tabla {
    background: white;
    padding: 25px;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(0,0,0,.08);
    overflow-x: auto;
}

input {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    box-sizing: border-box;
    font-size: .95rem;
}

input:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37,99,235,.15);
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 12px 18px;
    border-radius: 8px;
    cursor: pointer;
    margin-right: 10px;
    transition: .3s;
    font-weight: 600;
}

button:hover {
    background: #1d4ed8;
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
    margin: 20px 0;
}

p {
    color: #dc2626;
}

@media (max-width: 900px) {

    .categorias-container {
        grid-template-columns: 1fr;
    }

}
a {
    display: inline-block;
    text-decoration: none;
    background: #6163e9;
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