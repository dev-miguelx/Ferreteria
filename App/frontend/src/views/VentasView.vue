<script setup>
import { ref, onMounted } from 'vue';

import ventaApi from '../api/ventaApi.js';
import productoApi from '../api/productoApi.js';

const productos = ref([]);

const nombreCliente = ref('');

const productoSeleccionado = ref('');

const cantidad = ref(1);

const carrito = ref([]);

const usuario =
    JSON.parse(
        localStorage.getItem('usuario')
    );

const ventas = ref([]);
const ventaSeleccionada = ref(null);
const detalleVenta = ref([]);
    

const cargarProductos = async () => {

    try {

        const data =
            await productoApi.obtenerProductos();

        productos.value =
            data.filter(
                producto =>
                    producto.estado === 'ACTIVO'
            );

    } catch (error) {

        console.error(error);

    }

};

const agregarProducto = () => {

    const producto =
        productos.value.find(
            p =>
                p.id_producto ==
                productoSeleccionado.value
        );

    if (!producto) {

        alert(
            'Seleccione un producto'
        );

        return;

    }

    if (
        cantidad.value <= 0
    ) {

        alert(
            'Cantidad inválida'
        );

        return;

    }

    const existe =
        carrito.value.find(
            item =>
                item.id_producto ===
                producto.id_producto
        );

    if (existe) {

        alert(
            'El producto ya fue agregado'
        );

        return;

    }

    carrito.value.push({

        id_producto:
            producto.id_producto,

        nombre:
            producto.nombre,

        precioVenta:
            Number(
                producto.precioVenta
            ),

        cantidad:
            Number(
                cantidad.value
            ),

        subtotal:
            Number(
                producto.precioVenta
            ) *
            Number(
                cantidad.value
            )

    });

    productoSeleccionado.value = '';

    cantidad.value = 1;

};

const realizarVenta = async () => {

    try {

const venta = {

    id_usuario:
        usuario.id_usuario,

    nombreCliente:
        nombreCliente.value,

    productos:
        carrito.value.map(item => ({
            id_producto:
                item.id_producto,
            cantidad:
                item.cantidad
        }))
};

await ventaApi.crearVenta(venta);

alert(
    'Venta realizada correctamente'
);

nombreCliente.value = '';

carrito.value = [];

await cargarProductos();

await cargarVentas();

    } catch (error) {

        alert(
            error.response?.data?.mensaje ||
            error.response?.data?.error ||
            'Error al realizar venta'
        );

    }

};

const cargarVentas = async () => {

    try {

        ventas.value =
            await ventaApi.obtenerVentas();

    } catch (error) {

        console.error(error);

    }

};
const verDetalleVenta = async (idVenta) => {

    try {

        const venta =
            await ventaApi.obtenerVentaPorId(
                idVenta
            );

        ventaSeleccionada.value =
            venta;

        detalleVenta.value =
            venta.detalle;

    } catch (error) {

        console.error(error);

        alert(
            'Error al obtener detalle'
        );

    }

};

const eliminarProductoCarrito = (
    idProducto
) => {

    carrito.value =
        carrito.value.filter(
            item =>
                item.id_producto !==
                idProducto
        );

};



onMounted(async () => {

    await cargarProductos();
    await cargarVentas();

});
</script>

<template>
<router-link to="/dashboard">
    Volver al Dashboard
</router-link>

<hr>
<div class="venta-container">
<h2 class="text-xl font-bold text-slate-700 mb-6 text-center">Nueva Venta</h2>

<div>

    <input
        v-model="nombreCliente"
        placeholder="Nombre del cliente"
    />

</div>

<br>

<div>

    <select
        v-model="productoSeleccionado"
    >

        <option value="">
            Seleccione producto
        </option>

        <option
            v-for="producto in productos"
            :key="producto.id_producto"
            :value="producto.id_producto"
        >

            {{ producto.nombre }}

        </option>

    </select>

</div>

<br>

<div>

    <input
        v-model="cantidad"
        type="number"
        step="0.01"
        placeholder="Cantidad"
    />

</div>

<br>

<button
    @click="agregarProducto"
>
    Agregar Producto
</button>

<hr>
<h1>Ventas</h1>

<hr>
<h2 class="text-xl font-bold text-slate-700 mb-6 text-center">Carrito</h2>
</div>
<table
    border="1"
    cellpadding="5"
    v-if="carrito.length > 0"
>

    <thead>

        <tr>

            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio</th>
            <th>Subtotal</th>
            <th>Acciones</th>
        </tr>

    </thead>

    <tbody>

        <tr
            v-for="item in carrito"
            :key="item.id_producto"
        >

            <td>
                {{ item.nombre }}
            </td>

            <td>
                {{ item.cantidad }}
            </td>

            <td>
                {{ item.precioVenta }}
            </td>

            <td>
                {{ item.subtotal }}
            </td>
            <td>

    <button
        @click="
            eliminarProductoCarrito(
                item.id_producto
            )
        "
    >
        Eliminar
    </button>

</td>

        </tr>

    </tbody>

</table>
<button
    @click="realizarVenta"
>
    Realizar Venta
</button>
<div class="productos-disponibles">
<h2>Productos disponibles</h2>

<table
    border="1"
    cellpadding="5"
    v-if="productos.length > 0"
>

    <thead>

        <tr>

            <th>ID</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>Stock</th>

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
                {{ producto.precioVenta }}
            </td>

            <td>
                {{ producto.stock }}
            </td>

        </tr>

    </tbody>

</table>
<hr>
</div>
<div class="historial-ventas">
<h2 class="text-xl font-bold text-slate-700 mb-6 text-center">Historial de Ventas</h2>

<table
    border="1"
    cellpadding="5"
    v-if="ventas.length > 0"
>

    <thead>

        <tr>

            <th>ID</th>
            <th>Cliente</th>
            <th>Total</th>
            <th>Usuario</th>
            <th>Fecha</th>
            <th>Acciones</th>

        </tr>

    </thead>

    <tbody>

        <tr
            v-for="venta in ventas"
            :key="venta.id_venta"
        >

            <td>
                {{ venta.id_venta }}
            </td>

            <td>
                {{ venta.nombreCliente }}
            </td>

<td>
    ${{ venta.totalVenta }}
</td>

            <td>
                {{ venta.usuario }}
            </td>

            <td>
                {{ venta.created_at }}
            </td>

            <td>

    <button
        @click="verDetalleVenta(
            venta.id_venta
        )"
    >
        Ver Detalle
    </button>

</td>
            

        </tr>

    </tbody>

</table>

<hr>
</div>
<div class="detalle-venta" v-if="ventaSeleccionada">

    <h2>
        Detalle Venta #{{ ventaSeleccionada.id_venta }}
    </h2>

    <p>
        Cliente:
        {{ ventaSeleccionada.nombreCliente }}
    </p>

    <p>
        Total:
        ${{ ventaSeleccionada.totalVenta }}
    </p>

    <table
        border="1"
        cellpadding="5"
    >

        <thead>

            <tr>

                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio</th>
                <th>Subtotal</th>
                <th>Acciones</th>

            </tr>

        </thead>

        <tbody>

            <tr
                v-for="item in detalleVenta"
                :key="item.id_detalle"
            >

                <td>
                    {{ item.nombre }}
                </td>

                <td>
                    {{ item.cantidad }}
                </td>

                <td>
                    {{ item.precioUnitario }}
                </td>

                <td>
                    {{ item.subtotal }}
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

.venta-container {
    display: grid;
    grid-template-columns: 380px 1fr;
    gap: 25px;
    margin-top: 20px;
    margin-bottom: 25px;
}

.formulario-venta {
    background: white;
    padding: 25px;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, .08);
    height: fit-content;
}

.carrito {
    background: white;
    padding: 25px;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, .08);
}

.productos-disponibles,
.historial-ventas,
.detalle-venta {
    background: white;
    padding: 25px;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, .08);
    margin-bottom: 25px;
    overflow-x: auto;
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

input[type="number"] {
    text-align: right;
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
    color: #334155;
    margin-bottom: 10px;
}

.detalle-venta p {
    font-weight: 600;
}

@media (max-width: 1000px) {

    .venta-container {
        grid-template-columns: 1fr;
    }

}

.container {
    padding: 20px;
}

.card {
    background: white;
    padding: 20px;
    border-radius: 10px;
    margin-bottom: 20px;
    box-shadow:
        0 2px 8px rgba(0,0,0,.1);
}

a {
    display: inline-block;
    text-decoration: none;
    background: #1c70dd;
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