<template>
    <div id="inicio" class="w-full max-w-[1200px] mx-auto bg-[#f1f1f1] rounded-[15px] p-4 sm:p-6">

        <!-- Encabezado Principal -->
        <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h1 class="text-2xl sm:text-[32px] font-bold text-[#333] flex items-center gap-3 uppercase">
                <span class="text-[#ff7f50] text-3xl">📂</span>
                <span>LEGISLACIÓN</span>
            </h1>
        </div>

        <!-- Contenedor Dos Columnas (Izquierda Contenido / Derecha Sidebar) -->
        <div class="flex flex-col lg:flex-row justify-between items-start gap-6">

            <!-- ================= COLUMNA IZQUIERDA: CONTENIDO PRINCIPAL ================= -->
            <div class="w-full lg:w-[65%] flex flex-col">

                <!-- Bloque 1: LEY Nº 10074 -->
                <div class="mb-4">
                    <div class="bg-[#142c3e] text-[#fafafa] px-5 py-3.5 text-xl sm:text-[26px] font-bold leading-[1.2] mb-4">
                        LEY Nº 10074
                    </div>
                    <div class="flex flex-col items-end gap-3 text-right">
                        <a
                            href="https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2018/07/080812_BOCba.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="text-[#142c3e] hover:text-[#EF7C53] text-[15px] sm:text-base font-bold transition-colors"
                        >
                            Publicación en Boletín Oficial
                        </a>
                        <a
                            href="https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/Ley-10074-texto-ordenado.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="text-[#142c3e] hover:text-[#EF7C53] text-[15px] sm:text-base font-bold transition-colors"
                        >
                            Descargá Completa – Texto Ordenado
                        </a>
                    </div>
                </div>

                <!-- Cita Destacada -->
                <blockquote class="my-8 sm:my-10 px-4 text-center max-w-[680px] mx-auto select-none">
                    <span class="block text-[46px] sm:text-[52px] leading-none font-bold italic text-[#142C3E]/90 mb-2">
                        “
                    </span>
                    <p class="text-2xl sm:text-[31px] leading-[1.45] font-bold italic text-[#142C3E] drop-shadow-[0_2px_6px_rgba(0,0,0,0.22)]">
                        La edición electrónica del Boletín Oficial de la Provincia de Córdoba tiene carácter oficial, obligatoria y auténtica.
                    </p>
                    <span class="block text-[46px] sm:text-[52px] leading-none font-bold italic text-[#142C3E]/90 mt-3">
                        ”
                    </span>
                </blockquote>

                <!-- Resto de Normativas (Decreto 1117-13, Decreto 2054-15, Ley Nº 10303) -->
                <div class="flex flex-col gap-6 mb-6">
                    <div
                        v-for="norma in Normativas_Adicionales"
                        :key="norma.titulo"
                    >
                        <div class="bg-[#142c3e] text-[#fafafa] px-5 py-3.5 text-xl sm:text-[26px] font-semibold leading-[1.2] mb-3.5">
                            {{ norma.titulo }} a
                        </div>
                        <div class="text-right">
                            <a
                                :href="norma.url"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-[#142c3e] hover:text-[#EF7C53] text-[15px] sm:text-base font-bold transition-colors"
                            >
                                {{ norma.textoEnlace }}
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Botón Volver -->
                <div class="mt-4">
                    <button
                        type="button"
                        @click="router.back()"
                        class="text-sm font-semibold text-[#142C3E] hover:text-[#EF7C53] hover:underline cursor-pointer"
                    >
                        ← Volver
                    </button>
                </div>

            </div>

            <!-- ================= COLUMNA DERECHA: CALENDARIO Y WIDGETS ================= -->
            <aside class="w-full lg:w-[32%] bg-white rounded-[8px] shadow-[0_0_10px_rgba(0,0,0,0.18)] p-4 flex flex-col gap-5">

                <!-- 1. CALENDARIO DE ARCHIVOS -->
                <div class="w-full border border-gray-200 rounded overflow-hidden select-none">

                    <!-- Cabecera Azul del Año -->
                    <div class="bg-[#1b86d9] text-white flex items-center justify-between px-3 py-2">
                        <button
                            type="button"
                            @click="Cambiar_Anio(-1)"
                            :disabled="Anio_Seleccionado <= Anio_Minimo"
                            :class="Anio_Seleccionado <= Anio_Minimo ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/20 cursor-pointer'"
                            class="w-7 h-7 flex items-center justify-center rounded font-bold transition-colors"
                            title="Año anterior"
                        >
                            &lt;
                        </button>

                        <div class="relative">
                            <select
                                v-model="Anio_Seleccionado"
                                class="appearance-none bg-transparent text-white font-bold text-sm pr-5 pl-2 py-0.5 cursor-pointer focus:outline-none text-center"
                            >
                                <option
                                    v-for="anio in Anios_Disponibles"
                                    :key="anio"
                                    :value="anio"
                                    class="text-[#142C3E] bg-white font-semibold"
                                >
                                    {{ anio }}
                                </option>
                            </select>
                            <span class="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[10px]">
                                ▼
                            </span>
                        </div>

                        <button
                            type="button"
                            @click="Cambiar_Anio(1)"
                            :disabled="Anio_Seleccionado >= Anio_Maximo"
                            :class="Anio_Seleccionado >= Anio_Maximo ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/20 cursor-pointer'"
                            class="w-7 h-7 flex items-center justify-center rounded font-bold transition-colors"
                            title="Año siguiente"
                        >
                            &gt;
                        </button>
                    </div>

                    <!-- Grilla de 12 Meses -->
                    <div class="grid grid-cols-4 gap-1 p-1.5 bg-[#e6eef4]">
                        <button
                            v-for="(mes, index) in Meses_Del_Anio"
                            :key="mes.corto"
                            type="button"
                            @click="Ir_A_Publicaciones_Mes(index)"
                            class="bg-[#6eb5e5] hover:bg-[#001f2e] text-white flex flex-col justify-between p-2 h-[54px] rounded-[2px] transition-colors cursor-pointer text-left"
                        >
                            <span class="text-xs font-bold leading-none">
                                {{ mes.corto }}
                            </span>
                            <span class="text-[10px] self-end opacity-95 font-medium">
                                {{ Obtener_Cantidad_Posts(Anio_Seleccionado, index) }} Posts
                            </span>
                        </button>
                    </div>
                </div>

                <!-- 2. BOTÓN PUBLICÁ INGRESANDO AQUÍ -->
                <div class="flex flex-col items-center gap-3">
                    <a
                        href="https://cidi.cba.gov.ar/portal-publico/"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="hover:opacity-95 transition-opacity"
                    >
                        <img
                            src="/Imagenes_Boletin/boton-pubilca-aca.png"
                            alt="Publicá Ingresando Aquí"
                            class="w-[281px] h-auto object-contain mx-auto"
                        />
                    </a>

                    <!-- 3. BOTÓN PREGUNTAS FRECUENTES -->
                    <router-link
                        to="/preguntas-frecuentes"
                        class="hover:opacity-95 transition-opacity"
                    >
                        <img
                            src="/Imagenes_Boletin/boton-preguntas-frecuentes.png"
                            alt="Preguntas Frecuentes"
                            class="w-[281px] h-auto object-contain mx-auto"
                        />
                    </router-link>
                </div>

                <!-- 4. NOVEDADES (CARRUSEL DE 4 IMÁGENES) -->
                <div class="w-full pt-2">
                    <div class="flex items-center justify-center gap-3 mb-4 text-[#142C3E] font-bold text-base">
                        <span class="h-[2px] bg-[#142C3E] flex-1 max-w-[45px]"></span>
                        <span>NOVEDADES</span>
                        <span class="h-[2px] bg-[#142C3E] flex-1 max-w-[45px]"></span>
                    </div>

                    <div class="relative w-full overflow-hidden rounded-[5px]">
                        <a
                            :href="Slides_Novedades[Indice_Novedad].url"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="block w-full"
                        >
                            <img
                                :src="Slides_Novedades[Indice_Novedad].imagen"
                                :alt="Slides_Novedades[Indice_Novedad].alt"
                                class="w-full h-auto block rounded-[5px]"
                            />
                        </a>

                        <button
                            type="button"
                            @click="Anterior_Novedad()"
                            aria-label="Banner anterior"
                            class="absolute left-2 top-1/2 -translate-y-1/2 w-[30px] h-[30px] rounded-full bg-[#142C3E]/75 hover:bg-[#142C3E] text-white flex items-center justify-center text-lg cursor-pointer"
                        >
                            &#10094;
                        </button>

                        <button
                            type="button"
                            @click="Siguiente_Novedad()"
                            aria-label="Banner siguiente"
                            class="absolute right-2 top-1/2 -translate-y-1/2 w-[30px] h-[30px] rounded-full bg-[#142C3E]/75 hover:bg-[#142C3E] text-white flex items-center justify-center text-lg cursor-pointer"
                        >
                            &#10095;
                        </button>
                    </div>

                    <div class="flex justify-center items-center gap-2 mt-2.5">
                        <button
                            v-for="(slide, idx) in Slides_Novedades"
                            :key="idx"
                            type="button"
                            @click="Ir_A_Novedad(idx)"
                            :class="Indice_Novedad === idx ? 'bg-[#142C3E]' : 'bg-[#b8c1c7]'"
                            class="w-2 h-2 rounded-full transition-colors cursor-pointer"
                        />
                    </div>
                </div>

                <!-- 5. CANALES INFORMATIVOS -->
                <div class="w-full pt-1">
                    <div class="flex items-center justify-center gap-2 mb-4 text-[#142C3E] font-bold text-sm sm:text-base">
                        <span class="h-[2px] bg-[#142C3E] flex-1 max-w-[35px]"></span>
                        <span>CANALES INFORMATIVOS</span>
                        <span class="h-[2px] bg-[#142C3E] flex-1 max-w-[35px]"></span>
                    </div>

                    <div class="flex justify-between items-start gap-1">
                        <a
                            v-for="red in Canales_Redes"
                            :key="red.nombre"
                            :href="red.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="flex-1 flex flex-col items-center text-[#142C3E] hover:opacity-80 transition-opacity"
                        >
                            <img
                                :src="red.icono"
                                :alt="red.nombre"
                                class="w-10 h-10 object-contain mb-1.5"
                            />
                            <span class="text-[10px] font-bold whitespace-nowrap">
                                {{ red.nombre }}
                            </span>
                        </a>
                    </div>

                    <div class="w-full h-[2px] bg-[#142C3E] mt-5"></div>
                </div>

                <!-- 6. DIRECCIÓN DE INFORMÁTICA JURÍDICA -->
                <div class="w-full bg-[#f6f2f2] p-2.5 rounded text-center text-[11px] tracking-tight text-[#333]">
                    <a
                        href="https://direccioninformaticajuridica.cba.gov.ar/"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="font-bold text-[#003f5a] hover:underline"
                    >
                        DIRECCIÓN DE INFORMÁTICA JURÍDICA
                    </a>
                    <span> - LEGISLACIÓN PROVINCIAL</span>
                </div>

            </aside>

        </div>
    </div>
</template>

<script setup>

    // ----- Imports ----- //
    import { ref, onMounted, onUnmounted } from 'vue'
    import { useRouter } from 'vue-router'

    const router = useRouter()

    // ----- Normativas Adicionales ----- //
    const Normativas_Adicionales = [
        {
            titulo: 'Decreto 1117-13',
            textoEnlace: 'Descargá Aquí',
            url: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/Decreto-1117-13.pdf'
        },
        {
            titulo: 'Decreto 2054-15',
            textoEnlace: 'Descargá Aquí',
            url: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/Decreto-2054-15.pdf'
        },
        {
            titulo: 'Ley Nº 10303',
            textoEnlace: 'Publicación en Boletín Oficial',
            url: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2015/10/09102015_BOCba_1slKjnF84.pdf'
        }
    ]

    // ----- Constantes y Datos Estáticos del Sidebar ----- //
    const Meses_Del_Anio = [
        { corto: 'Ene', largo: 'enero' },
        { corto: 'Feb', largo: 'febrero' },
        { corto: 'Mar', largo: 'marzo' },
        { corto: 'Abr', largo: 'abril' },
        { corto: 'May', largo: 'mayo' },
        { corto: 'Jun', largo: 'junio' },
        { corto: 'Jul', largo: 'julio' },
        { corto: 'Ago', largo: 'agosto' },
        { corto: 'Sep', largo: 'septiembre' },
        { corto: 'Oct', largo: 'octubre' },
        { corto: 'Nov', largo: 'noviembre' },
        { corto: 'Dic', largo: 'diciembre' }
    ]

    const Slides_Novedades = [
        {
            imagen: '/Imagenes_Boletin/Banner-Web-Seguinos-en-nuestras-redes-sociales-07.jpg',
            url: 'https://www.instagram.com/boecba/',
            alt: 'Seguinos en nuestras redes sociales'
        },
        {
            imagen: '/Imagenes_Boletin/Paso-a-paso-para-publicar.jpg',
            url: 'https://www.instagram.com/reel/Df7I1_TliL1/?fqnt=cHFlZGo3YWEzaXQ4',
            alt: 'Paso a paso para publicar'
        },
        {
            imagen: '/Imagenes_Boletin/PUBLICACION-DEL-PAGO.jpg',
            url: 'https://www.instagram.com/p/DewdoA3lgAU/?rpxt=d3A0cmkwOWFqMGRw',
            alt: 'Publicación del pago'
        },
        {
            imagen: '/Imagenes_Boletin/Cuando-se-publica-un-edicto-banner.jpg',
            url: 'https://www.instagram.com/p/DfUg50JCDTR/?xtok=MWJ6cHF3NmFhamxzYQ==',
            alt: 'Cuando se publica un edicto banner'
        }
    ]

    const Canales_Redes = [
        {
            nombre: 'X',
            url: 'https://x.com/boecba',
            icono: '/Imagenes_Boletin/Iconos-Redes-Sociales_icono-x.png'
        },
        {
            nombre: 'Facebook',
            url: 'https://www.facebook.com/share/1F2B2Xvb6e/',
            icono: '/Imagenes_Boletin/Iconos-Redes-Sociales_icono-facebook.png'
        },
        {
            nombre: 'Instagram',
            url: 'https://www.instagram.com/boecba',
            icono: '/Imagenes_Boletin/Iconos-Redes-Sociales_icono-instagram.png'
        },
        {
            nombre: 'YouTube',
            url: 'https://www.youtube.com/@boecba',
            icono: '/Imagenes_Boletin/Iconos-Redes-Sociales_icono-you-tube.png'
        },
        {
            nombre: 'WhatsApp',
            url: 'https://wa.me/543518681715',
            icono: '/Imagenes_Boletin/Iconos-Redes-Sociales_icono-whatsapp.png'
        }
    ]

    // ----- Variables de Calendario ----- //
    const Fecha_Actual = new Date(2026, 11, 2)
    const Anio_Maximo = Fecha_Actual.getFullYear()
    const Anio_Minimo = Anio_Maximo - 5
    const Anios_Disponibles = Array.from({ length: 6 }, (_, i) => Anio_Maximo - i)
    const Anio_Seleccionado = ref(Anio_Maximo)

    // ----- Variables del Carrusel ----- //
    const Indice_Novedad = ref(0)
    let Intervalo_Carrusel = null

    // ----- Funciones de Calendario ----- //
    const Cambiar_Anio = (delta) => {
        const nuevo = Anio_Seleccionado.value + delta
        if (nuevo >= Anio_Minimo && nuevo <= Anio_Maximo) {
            Anio_Seleccionado.value = nuevo
        }
    }

    const Ir_A_Publicaciones_Mes = () => {
        router.push('/')
    }

    const Obtener_Cantidad_Posts = (anio, mesIndex) => {
        if (anio === 2026 && mesIndex === 11) return 2
        const diasMes = new Date(anio, mesIndex + 1, 0).getDate()
        let habiles = 0
        for (let d = 1; d <= diasMes; d++) {
            const diaSemana = new Date(anio, mesIndex, d).getDay()
            if (diaSemana !== 0 && diaSemana !== 6) habiles++
        }
        return habiles
    }

    // ----- Funciones del Carrusel ----- //
    const Siguiente_Novedad = () => {
        Indice_Novedad.value = (Indice_Novedad.value + 1) % Slides_Novedades.length
        Reiniciar_Carrusel()
    }

    const Anterior_Novedad = () => {
        Indice_Novedad.value = (Indice_Novedad.value - 1 + Slides_Novedades.length) % Slides_Novedades.length
        Reiniciar_Carrusel()
    }

    const Ir_A_Novedad = (idx) => {
        Indice_Novedad.value = idx
        Reiniciar_Carrusel()
    }

    const Iniciar_Carrusel = () => {
        Intervalo_Carrusel = setInterval(() => {
            Indice_Novedad.value = (Indice_Novedad.value + 1) % Slides_Novedades.length
        }, 5000)
    }

    const Reiniciar_Carrusel = () => {
        clearInterval(Intervalo_Carrusel)
        Iniciar_Carrusel()
    }

    onMounted(() => {
        Iniciar_Carrusel()
    })

    onUnmounted(() => {
        clearInterval(Intervalo_Carrusel)
    })

</script>