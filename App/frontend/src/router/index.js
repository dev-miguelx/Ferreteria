import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import UsuariosView from '../views/UsuariosView.vue'
import CategoriasView from '../views/CategoriasView.vue'
import ProductosView from '../views/ProductosView.vue'
import VentasView from '../views/VentasView.vue'

const routes = [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path: '/login',
        component: LoginView
    },
    {
        path: '/dashboard',
        component: DashboardView
    },
    {
        path: '/usuarios',
        component: UsuariosView
    },
    {
        path: '/categorias',
        component: CategoriasView
    },
    {
        path: '/productos',
        component: ProductosView
    },
    {
        path: '/ventas',
        component: VentasView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router