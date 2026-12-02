<template>
    <div class="w-full max-w-[1200px] mx-auto bg-[#f1f1f1] rounded-[15px] p-4 sm:p-6">
        
        <!-- Encabezado Principal -->
        <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h1 class="text-2xl sm:text-[32px] font-bold text-[#333] flex items-center gap-3">
                <span class="text-[#ff7f50] text-3xl">📂</span>
                <span>{{ Titulo_Listado }}</span>
            </h1>

            <!-- Botón para volver a Últimas Publicaciones si se filtró por mes -->
            <button
                v-if="Mes_Seleccionado !== null"
                @click="Restaurar_Ultimas_Publicaciones()"
                class="bg-[#172c3f] hover:bg-[#003f5a] text-white text-xs font-bold uppercase px-4 py-2 rounded shadow transition-colors cursor-pointer"
            >
                ← Volver a Últimas Publicaciones
            </button>
        </div>

        <!-- Contenedor Dos Columnas (64% Izquierda / 32% Derecha) -->
        <div class="flex flex-col lg:flex-row justify-between items-start gap-6">

            <!-- ================= COLUMNA IZQUIERDA: LISTADO DE FECHAS ================= -->
            <div class="w-full lg:w-[65%] flex flex-col gap-2.5">
                
                <div
                    v-for="item in Publicaciones_Mostradas"
                    :key="item.id"
                    class="w-full"
                >
                    <!-- Barra de Fecha -->
                    <div
                        @click="Alternar_Fecha(item)"
                        :class="item.esHoy ? 'cursor-default' : 'cursor-pointer hover:bg-gray-50'"
                        class="w-full bg-white px-5 sm:px-7 py-3 rounded-[5px] shadow-[0_0_10px_rgba(0,0,0,0.08)] flex items-center justify-between transition-colors select-none"
                    >
                        <div class="flex items-center gap-3">
                            <span class="text-[#ff7f50] text-base">📅</span>
                            <span class="text-sm font-bold text-[#003f5a] uppercase tracking-wide">
                                {{ item.fechaTexto }}
                            </span>
                        </div>
                        <span v-if="!item.esHoy" class="text-xs text-gray-400 font-bold">
                            {{ Fechas_Abiertas[item.id] ? '▲' : '▼' }}
                        </span>
                    </div>

                    <!-- Desplegable de Secciones -->
                    <ul
                        v-if="item.esHoy || Fechas_Abiertas[item.id]"
                        class="mt-1.5 flex flex-col gap-1 pl-1"
                    >
                        <li
                            v-for="(sec, idx) in item.secciones"
                            :key="idx"
                        >
                            <a
                                :href="sec.url"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="group flex items-center gap-3 bg-white hover:bg-[#333333] px-4 py-2.5 rounded-[4px] border border-gray-200 shadow-xs transition-colors"
                            >
                                <!-- Ícono de Documento -->
                                <span class="w-7 h-7 flex items-center justify-center rounded bg-gray-100 group-hover:bg-white/15 text-[#003f5a] group-hover:text-white transition-colors shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </span>

                                <!-- Nombre de la Sección -->
                                <h2 class="text-xs sm:text-[13px] font-bold text-[#222] group-hover:text-white transition-colors">
                                    {{ sec.titulo }}
                                </h2>
                            </a>
                        </li>
                    </ul>
                </div>

            </div>

            <!-- ================= COLUMNA DERECHA: CALENDARIO Y WIDGETS ================= -->
            <aside class="w-full lg:w-[32%] bg-white rounded-[8px] shadow-[0_0_10px_rgba(0,0,0,0.18)] p-4 flex flex-col gap-5">

                <!-- 1. CALENDARIO DE ARCHIVOS -->
                <div class="w-full border border-gray-200 rounded overflow-hidden select-none">
                    
                    <!-- Cabecera Azul del Año -->
                    <div class="bg-[#1b86d9] text-white flex items-center justify-between px-3 py-2">
                        <!-- Flecha Año Anterior -->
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

                        <!-- Desplegable Año (Año actual y 5 anteriores) -->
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

                        <!-- Flecha Año Siguiente -->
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
                            :key="mes.nombre"
                            type="button"
                            @click="Seleccionar_Mes(index)"
                            :class="Mes_Seleccionado === index && Anio_Filtro === Anio_Seleccionado
                                ? 'bg-[#001f2e] text-white'
                                : 'bg-[#6eb5e5] hover:bg-[#001f2e] text-white'"
                            class="flex flex-col justify-between p-2 h-[54px] rounded-[2px] transition-colors cursor-pointer text-left"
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
                    <button
                        type="button"
                        @click="router.push('/preguntas-frecuentes')"
                        class="hover:opacity-95 transition-opacity cursor-pointer"
                    >
                        <img
                            src="/Imagenes_Boletin/boton-preguntas-frecuentes.png"
                            alt="Preguntas Frecuentes"
                            class="w-[281px] h-auto object-contain mx-auto"
                        />
                    </button>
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

                        <!-- Flecha Izquierda -->
                        <button
                            type="button"
                            @click="Anterior_Novedad()"
                            aria-label="Banner anterior"
                            class="absolute left-2 top-1/2 -translate-y-1/2 w-[30px] h-[30px] rounded-full bg-[#142C3E]/75 hover:bg-[#142C3E] text-white flex items-center justify-center text-lg cursor-pointer"
                        >
                            &#10094;
                        </button>

                        <!-- Flecha Derecha -->
                        <button
                            type="button"
                            @click="Siguiente_Novedad()"
                            aria-label="Banner siguiente"
                            class="absolute right-2 top-1/2 -translate-y-1/2 w-[30px] h-[30px] rounded-full bg-[#142C3E]/75 hover:bg-[#142C3E] text-white flex items-center justify-center text-lg cursor-pointer"
                        >
                            &#10095;
                        </button>
                    </div>

                    <!-- Puntitos Indicadores -->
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
    import { ref, computed, onMounted, onUnmounted } from 'vue'
    import { useRouter } from 'vue-router'

    const router = useRouter()

    // ----- Constantes y Datos Estáticos ----- //
    const Dias_Semana = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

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

    // ----- Variables de Fecha y Calendario ----- //
    const Fecha_Actual = new Date(2026, 11, 2) // Miércoles 2 de diciembre de 2026
    const Anio_Maximo = Fecha_Actual.getFullYear() // 2026
    const Anio_Minimo = Anio_Maximo - 5            // 2021 (Año actual + 5 anteriores)

    const Anios_Disponibles = Array.from({ length: 6 }, (_, i) => Anio_Maximo - i)

    const Anio_Seleccionado = ref(Anio_Maximo)
    const Anio_Filtro = ref(null)
    const Mes_Seleccionado = ref(null)
    const Fechas_Abiertas = ref({})

    // ----- Variables del Carrusel ----- //
    const Indice_Novedad = ref(0)
    let Intervalo_Carrusel = null

    // ----- Generador de Publicaciones y Enlaces PDF Oficiales ----- //
    const Construir_Item_Fecha = (fechaObj, esHoy = false) => {
        const dia = fechaObj.getDate()
        const mesIndex = fechaObj.getMonth()
        const anio = fechaObj.getFullYear()

        const dd = String(dia).padStart(2, '0')
        const mm = String(mesIndex + 1).padStart(2, '0')
        const yy = String(anio).slice(-2)
        const baseUrl = `https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/${anio}/${mm}`

        const secciones = [
            { titulo: '1° Sección: Legislación - Normativas', url: `${baseUrl}/1_Secc_${dd}${mm}${yy}.pdf` },
            { titulo: '2° Sección: Judiciales', url: `${baseUrl}/2_Secc_${dd}${mm}${yy}.pdf` },
            { titulo: '3° Sección: Sociedades - Personas Jurídicas - Asambleas y Otras', url: `${baseUrl}/3_Secc_${dd}${mm}${yy}.pdf` },
            { titulo: '4° Sección: Notificaciones, Licitaciones y Contrataciones', url: `${baseUrl}/4_Secc_${dd}${mm}${yy}.pdf` },
            { titulo: '5° Sección: Municipalidades y Comunas: Legislación - Normativas', url: `${baseUrl}/5_Secc_${dd}${mm}${yy}.pdf` }
        ]

        return {
            id: `${anio}-${mm}-${dd}`,
            fechaTexto: `${Dias_Semana[fechaObj.getDay()]}, ${dia} de ${Meses_Del_Anio[mesIndex].largo} de ${anio}`,
            esHoy,
            secciones
        }
    }

    // Genera las 30 últimas fechas hábiles
    const Ultimas_30_Publicaciones = computed(() => {
        const lista = []
        const cursor = new Date(Fecha_Actual)
        while (lista.length < 30) {
            const diaSemana = cursor.getDay()
            if (diaSemana !== 0 && diaSemana !== 6) {
                lista.push(Construir_Item_Fecha(new Date(cursor), lista.length === 0))
            }
            cursor.setDate(cursor.getDate() - 1)
        }
        return lista
    })

    // Genera las publicaciones del mes seleccionado en el calendario
    const Publicaciones_Por_Mes = computed(() => {
        if (Mes_Seleccionado.value === null || Anio_Filtro.value === null) return []
        const lista = []
        const ultimoDia = new Date(Anio_Filtro.value, Mes_Seleccionado.value + 1, 0).getDate()
        const limiteDia = (Anio_Filtro.value === Fecha_Actual.getFullYear() && Mes_Seleccionado.value === Fecha_Actual.getMonth())
            ? Fecha_Actual.getDate()
            : ultimoDia

        for (let d = limiteDia; d >= 1; d--) {
            const fecha = new Date(Anio_Filtro.value, Mes_Seleccionado.value, d)
            const diaSemana = fecha.getDay()
            if (diaSemana !== 0 && diaSemana !== 6) {
                const esHoy = fecha.toDateString() === Fecha_Actual.toDateString()
                lista.push(Construir_Item_Fecha(fecha, esHoy))
            }
        }
        return lista
    })

    const Publicaciones_Mostradas = computed(() => {
        return Mes_Seleccionado.value !== null ? Publicaciones_Por_Mes.value : Ultimas_30_Publicaciones.value
    })

    const Titulo_Listado = computed(() => {
        if (Mes_Seleccionado.value !== null && Anio_Filtro.value !== null) {
            return `Publicaciones mes de ${Meses_Del_Anio[Mes_Seleccionado.value].largo} de ${Anio_Filtro.value}`
        }
        return 'Últimas Publicaciones'
    })

    // ----- Funciones de Interacción ----- //
    const Alternar_Fecha = (item) => {
        if (item.esHoy) return // El desplegable del día actual no se puede cerrar
        Fechas_Abiertas.value[item.id] = !Fechas_Abiertas.value[item.id]
    }

    const Cambiar_Anio = (delta) => {
        const nuevo = Anio_Seleccionado.value + delta
        if (nuevo >= Anio_Minimo && nuevo <= Anio_Maximo) {
            Anio_Seleccionado.value = nuevo
        }
    }

    const Seleccionar_Mes = (mesIndex) => {
        Mes_Seleccionado.value = mesIndex
        Anio_Filtro.value = Anio_Seleccionado.value
        Fechas_Abiertas.value = {}
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const Restaurar_Ultimas_Publicaciones = () => {
        Mes_Seleccionado.value = null
        Anio_Filtro.value = null
        Fechas_Abiertas.value = {}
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