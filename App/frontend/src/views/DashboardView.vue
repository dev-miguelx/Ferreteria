<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

const usuario =
    JSON.parse(
        localStorage.getItem('usuario')
    );

    const cerrarSesion = () => {

    localStorage.removeItem(
        'usuario'
    );

    router.push('/login');

};
</script>

<template> 

    <div class="dashboard">

    <h1 class="text-4xl font-bold text-white mb-8 border-b border-white/30 pb-4">Ferretería</h1>
<hr>
<div class="user-card">

    <div>
        <h3>{{ usuario.nombreCompleto }}</h3>
        <span>{{ usuario.rol }}</span>
    </div>
</div>

    <hr>

<nav class="space-y-3" >
    <router-link to="/usuarios" class="block rounded-xl px-4 py-3 text-white text-lg transition-all duration-300 hover:bg-white/20 hover:translate-x-2">
        👥 Usuarios
    </router-link>

    <router-link to="/categorias" class="block rounded-xl px-4 py-3 text-white text-lg transition-all duration-300 hover:bg-white/20 hover:translate-x-2">
        📂 Categorías
    </router-link>

    <router-link to="/productos" class="block rounded-xl px-4 py-3 text-white text-lg transition-all duration-300 hover:bg-white/20 hover:translate-x-2">
        📦 Productos
    </router-link>

    <router-link to="/ventas" class="block rounded-xl px-4 py-3 text-white text-lg transition-all duration-300 hover:bg-white/20 hover:translate-x-2">
        💰 Ventas
    </router-link>
</nav>
<button
    @click="cerrarSesion"
    class="mt-8 w-full rounded-xl bg-red-500 px-4 py-3 text-white font-semibold transition hover:bg-red-600"
>
    🚪 Cerrar Sesión
</button>
</div>
</template>

<style scoped>
.user-card {

    display: flex;

    align-items: center;

    gap: 15px;

    background: rgba(255,255,255,.15);

    padding: 15px;

    border-radius: 15px;

    margin-bottom: 30px;

}
.user-card h3 {

    color: white;

    margin: 0;

    font-size: 1rem;

}

.user-card span {

    color: rgba(255,255,255,.8);

    font-size: .85rem;

}
.dashboard {
    min-height: 100vh;
    width: 280px;
    background: linear-gradient(
        180deg,
        #4f7df3,
        #4374eb
    );
    padding: 40px 25px;
    box-shadow: 8px 0 25px rgba(0, 0, 0, 0.15);
}

hr {
    margin: 25px 0;
    border: none;
}

a {
    display: block;
    color: white;
    text-decoration: none;
    font-size: 1.3rem;
    padding: 15px 18px;
    margin-bottom: 12px;
    transition: .3s;
}


</style>