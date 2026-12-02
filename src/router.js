import { createRouter, createWebHistory } from 'vue-router'
import Inicio from './components/Inicio.vue'
import Instructivos from './components/Instructivos.vue'
import PreguntasFrecuentes from './components/PreguntasFrecuentes.vue'
import Legislacion from './components/Legislacion.vue'
import Contacto from './components/Contacto.vue'

const routes = [
    { path: '/', name: 'inicio', component: Inicio },
    { path: '/instructivos', name: 'instructivos', component: Instructivos },
    { path: '/preguntas-frecuentes', name: 'preguntas_frecuentes', component: PreguntasFrecuentes },
    { path: '/legislacion', name: 'legislacion', component: Legislacion },
    { path: '/contacto', name: 'contacto', component: Contacto }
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