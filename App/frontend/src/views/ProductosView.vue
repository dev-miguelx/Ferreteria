<script setup>
import { ref, onMounted } from 'vue';

import productoApi from '../api/productoApi.js';
import categoriaApi from '../api/categoriaApi.js';

const productos = ref([]);
const categorias = ref([]);

const nombre = ref('');
const descripcion = ref('');
const precioCompra = ref(0);
const precioVenta = ref(0);
const stock = ref(0);
const id_categoria = ref('');

const modoEdicion = ref(false);
const productoEditando = ref(null);

const cargarProductos = async () => {

    try {

        productos.value =
            await productoApi.obtenerProductos();

    } catch (error) {

        console.error(error);

    }

};

const cargarCategorias = async () => {

    try {

        const data =
            await categoriaApi.obtenerCategorias();

        categorias.value =
            data.filter(
                categoria =>
                    categoria.estado === 'ACTIVO'
            );

    } catch (error) {

        console.error(error);

    }

};
// INICIIO GUARDAR
const guardarProducto = async () => {

if (modoEdicion.value) {

    await productoApi.actualizarProducto(
        productoEditando.value,
        {
            nombre: nombre.value,
            descripcion: descripcion.value,
            precioCompra: precioCompra.value,
            precioVenta: precioVenta.value,
            stock: stock.value,
            id_categoria: id_categoria.value
        }
    );

    alert(
        'Producto actualizado correctamente'
    );

    cancelarEdicion();

} else {

    await productoApi.crearProducto({

        nombre: nombre.value,
        descripcion: descripcion.value,
        precioCompra: precioCompra.value,
        precioVenta: precioVenta.value,
        stock: stock.value,
        id_categoria: id_categoria.value

    });

    alert(
        'Producto creado correctamente'
    );

}
await cargarProductos();
};
// FIN GUARDAR 
const cargarProducto = (producto) => {

    productoEditando.value =
        producto.id_producto;

    nombre.value =
        producto.nombre;

    descripcion.value =
        producto.descripcion || '';

    precioCompra.value =
        producto.precioCompra;

    precioVenta.value =
        producto.precioVenta;

    stock.value =
        producto.stock;

    id_categoria.value =
        producto.id_categoria;

    modoEdicion.value = true;

};

const cancelarEdicion = () => {

    productoEditando.value = null;

    nombre.value = '';

    descripcion.value = '';

    precioCompra.value = 0;

    precioVenta.value = 0;

    stock.value = 0;

    id_categoria.value = '';

    modoEdicion.value = false;

};

const cambiarEstadoProducto = async (
    producto
) => {

    try {

        const nuevoEstado =
            producto.estado === 'ACTIVO'
                ? 'INACTIVO'
                : 'ACTIVO';

        await productoApi.cambiarEstado(
            producto.id_producto,
            nuevoEstado
        );

        await cargarProductos();

    } catch (error) {

        alert(
            error.response?.data?.mensaje ||
            'Error al cambiar estado'
        );

    }

};
onMounted(async () => {

    await cargarCategorias();
    await cargarProductos();

});
</script>

<template>

<router-link to="/dashboard">
    Volver al Dashboard
</router-link>
<h1>Productos</h1>

<hr>
<div class="productos-container">
<h2 class="text-xl font-bold text-slate-700 mb-6 text-center">Nuevo Producto</h2>

<div>
    <P>Nombre Producto</P>
    <input
        v-model="nombre"
        placeholder="Nombre"
    />

</div>

<div>
<P>Descripcion</P>
    <input
        v-model="descripcion"
        placeholder="Descripción"
    />

</div>
<div>
    <p>Precio Compra</p>
    <input
        v-model="precioCompra"
        type="number"
        placeholder="Precio Compra"
    />

</div>
<div>
    <p>Precio Venta</p>

    <input
        v-model="precioVenta"
        type="number"
        placeholder="Precio Venta"
    />
</div>
<div>
    <p>Stock</p>
    <input
        v-model="stock"
        type="number"
        placeholder="Stock"
    />

</div>
<div>

    <select v-model="id_categoria">

        <option value="">
            Seleccione categoría
        </option>

        <option
            v-for="categoria in categorias"
            :key="categoria.id_categoria"
            :value="categoria.id_categoria"
        >
            {{ categoria.nombre }}
        </option>

    </select>

</div>

<br>

<button
    @click="guardarProducto"
>
    {{
        modoEdicion
            ? 'Actualizar Producto'
            : 'Guardar Producto'
    }}
</button>

<button
    v-if="modoEdicion"
    @click="cancelarEdicion"
>
    Cancelar
</button>
</div>
<hr>

<table class="tabla" 
    border="1"
    cellpadding="5"
    v-if="productos.length > 0"
>

    <thead>

        <tr>

            <th>ID</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio Compra</th>
            <th>Precio Venta</th>
            <th>Stock</th>
            <th>Estado</th>
            <th>Acciones</th>

        </tr>

    </thead>

    <tbody>

        <tr
            v-for="producto in productos"
            :key="producto.id_producto"
        >

            <td>
                {{ producto.id_producto }}
            </td>

            <td>
                {{ producto.nombre }}
            </td>

            <td>
                {{ producto.categoria }}
            </td>

            <td>
                {{ producto.precioCompra }}
            </td>

            <td>
                {{ producto.precioVenta }}
            </td>

            <td>
                {{ producto.stock }}
            </td>

            <td>
                {{ producto.estado }}
            </td>
            <td>

    <button
        @click="cargarProducto(producto)"
    >
        Editar
    </button>

    <button
        @click="cambiarEstadoProducto(producto)"
    >
        {{
            producto.estado === 'ACTIVO'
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

h2 {
    color: #334155;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid #e2e8f0;
}


.productos-container {
    display: grid;
    grid-template-columns: 420px 1fr;
    gap: 25px;
    margin-top: 20px;
}
input,
select {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    box-sizing: border-box;
    font-size: .95rem;
    transition: .3s;
}

input:focus,
select:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, .15);
}



button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 4px 13px;
    border-radius: 5px;
    cursor: pointer;
    margin-right: 10px;
    transition: .3s;
    font-weight: 500;
}

button:hover {
    background: #1d4ed8;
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


hr {
    border: none;
    height: 1px;
    background: #cbd5e1;
    margin: 10px 0;
}

@media (max-width: 1000px) {

    .productos-container {
        grid-template-columns: 1fr;
    }

}

a {
    display: inline-block;
    text-decoration: none;
    background: hsl(215, 39%, 47%);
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