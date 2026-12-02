import { createRouter, createWebHistory } from 'vue-router'
import Inicio from '../components/Inicio.vue'

const routes = [
    { path: '/', name: 'inicio', component: Inicio },
    { path: '/instructivos', name: 'instructivos', component: () => import('../components/Instructivos.vue') },
    { path: '/preguntas-frecuentes', name: 'preguntas_frecuentes', component: () => import('../components/Preguntas_Frecuentes.vue') },
    { path: '/legislacion', name: 'legislacion', component: () => import('../components/Legislacion.vue') },
    { path: '/contacto', name: 'contacto', component: () => import('../components/Contacto.vue') }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (to.hash) {
            return { el: to.hash, behavior: 'smooth' }
        }
        return savedPosition || { top: 0, behavior: 'smooth' }
    }
})

export default router