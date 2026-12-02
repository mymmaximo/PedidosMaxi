<template>
    <div class="min-h-screen flex flex-col bg-white font-['Montserrat',sans-serif] text-[#333]">

        <!-- ================= HEADER ================= -->
        <header
            class="relative w-full bg-cover bg-center flex flex-col justify-between shadow-sm"
            style="background-image: url('/Imagenes_Boletin/background.jpg'); min-height: 250px;"
        >
            <!-- Contenedor Superior: Logo + Buscador -->
            <div class="w-full max-w-[1200px] mx-auto px-4 pt-7 pb-5 flex flex-col md:flex-row items-center justify-between gap-4">
                
                <!-- Logo Izquierda -->
                <div @click="router.push('/')" class="cursor-pointer">
                    <img
                        src="/Imagenes_Boletin/logo-boletin-oficial.png"
                        alt="Boletín Oficial de la Provincia de Córdoba"
                        class="w-[320px] sm:w-[427px] h-auto object-contain"
                    />
                </div>

                <!-- Buscador (Derecha) -->
                <form
                    @submit.prevent="Buscar_En_Boletin"
                    class="w-full md:w-[390px] bg-[#142c3e]/85 backdrop-blur-md p-1.5 rounded-lg border border-white/20 shadow-lg flex flex-row items-center gap-1.5"
                >
                    <div class="relative flex-1 flex items-center">
                        <!-- Ícono lupa izquierda -->
                        <svg
                            class="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            viewBox="0 0 24 24"
                        >
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                        </svg>

                        <input
                            v-model="Texto_Busqueda"
                            type="text"
                            placeholder="Buscar edictos, leyes, decretos..."
                            class="w-full bg-white text-[#142c3e] placeholder-gray-400 text-xs sm:text-sm font-medium text-left border-0 pl-9 pr-7 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#19b7ff]"
                        />

                        <!-- Botón limpiar texto -->
                        <button
                            v-if="Texto_Busqueda"
                            type="button"
                            @click="Limpiar_Busqueda"
                            aria-label="Limpiar búsqueda"
                            class="absolute right-2 text-gray-400 hover:text-gray-700 text-sm font-bold cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>

                    <button
                        type="submit"
                        class="bg-[#1b86d9] hover:bg-[#19b7ff] text-white text-xs sm:text-sm font-bold px-3.5 py-2 rounded-md transition-colors cursor-pointer shrink-0"
                    >
                        Buscar
                    </button>
                </form>

            </div>

            <!-- Barra de Acceso / Menú Computadora -->
            <nav class="w-full bg-[#172c3f] hidden md:flex justify-center">
                <ul class="w-full max-w-[1200px] flex items-center justify-center gap-1 lg:gap-4 px-4 h-[55px]">
                    <li v-for="item in Menu_Items" :key="item.nombre">
                        <!-- Enlace Externo (Red de Boletines) -->
                        <a
                            v-if="item.externo"
                            :href="item.ruta"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="px-3 py-2 text-sm font-semibold uppercase tracking-wide text-white hover:text-[#19b7ff] transition-colors"
                        >
                            {{ item.nombre }}
                        </a>
                        <!-- Enlace Interno Vue Router -->
                        <button
                            v-else
                            @click="router.push(item.ruta)"
                            :class="route.path === item.ruta ? 'text-[#19b7ff]' : 'text-white hover:text-[#19b7ff]'"
                            class="px-3 py-2 text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
                        >
                            {{ item.nombre }}
                        </button>
                    </li>
                </ul>
            </nav>

            <!-- Barra de Acceso / Menú Celular -->
            <div class="w-full bg-[#172c3f] md:hidden px-4 py-2.5 flex justify-between items-center">
                <span class="text-white text-xs font-bold uppercase tracking-wider">Menú Principal</span>
                <button
                    @click="Mostrar_Menu = !Mostrar_Menu"
                    class="text-white border border-white/30 rounded px-3 py-1 text-sm font-semibold hover:text-[#19b7ff] cursor-pointer"
                >
                    {{ Mostrar_Menu ? '✕ Cerrar' : '☰ Menú' }}
                </button>
            </div>

            <!-- Desplegable Celular -->
            <div v-if="Mostrar_Menu" class="w-full bg-[#172c3f] border-t border-white/10 md:hidden flex flex-col px-4 py-2">
                <template v-for="item in Menu_Items" :key="item.nombre">
                    <a
                        v-if="item.externo"
                        :href="item.ruta"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="py-2.5 text-sm font-semibold uppercase text-white hover:text-[#19b7ff] border-b border-white/10"
                    >
                        {{ item.nombre }}
                    </a>
                    <button
                        v-else
                        @click="router.push(item.ruta); Mostrar_Menu = false"
                        :class="route.path === item.ruta ? 'text-[#19b7ff]' : 'text-white'"
                        class="py-2.5 text-left text-sm font-semibold uppercase hover:text-[#19b7ff] border-b border-white/10 cursor-pointer"
                    >
                        {{ item.nombre }}
                    </button>
                </template>
            </div>
        </header>

        <!-- ================= CONTENIDO DE PÁGINA ================= -->
        <main class="flex-1 w-full py-6 px-3 sm:px-5">
            <router-view />
        </main>

        <!-- ================= PIE DE PÁGINA ================= -->
        <footer class="w-full bg-[#172c3f] text-white mt-10 pt-10 pb-4">
            <div class="w-full max-w-[1200px] mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                
                <!-- Columna Izquierda: Título + Logo Blanco -->
                <div class="flex flex-col items-center md:items-start gap-4">
                    <p class="font-bold text-sm text-white text-center md:text-left">
                        Boletín Oficial de la Provincia de Córdoba
                    </p>
                    <img
                        src="/Imagenes_Boletin/logo-horizontal-blanco-CBB.png"
                        alt="Gobierno de la Provincia de Córdoba - Hacer para crecer"
                        class="w-[260px] sm:w-[320px] h-auto object-contain"
                    />
                </div>

                <!-- Columna Central: Botones de Acceso / Menú -->
                <div class="flex flex-col items-center md:items-start md:pl-12 gap-1.5">
                    <template v-for="item in Menu_Items" :key="'footer-' + item.nombre">
                        <a
                            v-if="item.externo"
                            :href="item.ruta"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="text-[#45beff] hover:text-white text-[13px] font-medium uppercase transition-colors"
                        >
                            {{ item.nombre }}
                        </a>
                        <button
                            v-else
                            @click="router.push(item.ruta)"
                            class="text-[#45beff] hover:text-white text-[13px] font-medium uppercase transition-colors cursor-pointer text-left"
                        >
                            {{ item.nombre }}
                        </button>
                    </template>
                </div>

                <!-- Columna Derecha: Información de Contacto -->
                <div class="text-[12px] leading-relaxed text-gray-200 text-center md:text-left">
                    <p>Tel.: (0351) 5243000 interno 3789 o 3931</p>
                    <p>Celular: (0351) 158681715 - (0351) 153508565</p>
                    <p>Centro Cívico del Bicentenario</p>
                    <p>Córdoba - Argentina</p>
                </div>

            </div>

            <!-- Barra Inferior Centrada -->
            <div class="w-full border-t border-white/10 mt-8 pt-4 text-center text-xs text-[#ccc]">
                Gobierno de la Provincia de Córdoba - República Argentina
            </div>
        </footer>

    </div>
</template>

<script setup>
    import { ref } from 'vue'
    import { useRouter, useRoute } from 'vue-router'

    const router = useRouter()
    const route = useRoute()

    const Texto_Busqueda = ref('')
    const Mostrar_Menu = ref(false)

    const Menu_Items = [
        { nombre: 'Inicio', ruta: '/', externo: false },
        { nombre: 'INSTRUCTIVOS', ruta: '/instructivos', externo: false },
        { nombre: 'PREGUNTAS FRECUENTES', ruta: '/preguntas-frecuentes', externo: false },
        { nombre: 'LEGISLACIÓN', ruta: '/legislacion', externo: false },
        { nombre: 'Contacto', ruta: '/contacto', externo: false },
        { nombre: 'RED DE BOLETINES', ruta: 'https://reddeboletines.gob.ar/', externo: true }
    ]

    const Buscar_En_Boletin = () => {
        const consulta = Texto_Busqueda.value.trim()
        if (!consulta) return
        router.push({ path: '/', query: { q: consulta } })
    }

    const Limpiar_Busqueda = () => {
        Texto_Busqueda.value = ''
        if (route.query.q) {
            router.push({ path: '/' })
        }
    }
</script>