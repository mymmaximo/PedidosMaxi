<template>
    <div id="inicio" class="w-full max-w-[1200px] mx-auto bg-[#f1f1f1] rounded-[15px] p-4 sm:p-6">

        <!-- Encabezado Principal -->
        <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h1 class="text-2xl sm:text-[32px] font-bold text-[#333] flex items-center gap-3 uppercase">
                <span class="text-[#ff7f50] text-3xl">📂</span>
                <span>PREGUNTAS FRECUENTES</span>
            </h1>
        </div>

        <!-- Contenedor Dos Columnas (Izquierda Contenido / Derecha Sidebar) -->
        <div class="flex flex-col lg:flex-row justify-between items-start gap-6">

            <!-- ================= COLUMNA IZQUIERDA: CONTENIDO PRINCIPAL ================= -->
            <div class="w-full lg:w-[65%] flex flex-col">

                <!-- Bloque 1: ¿Qué es el BOE? -->
                <div class="bg-[#142c3e] text-[#e9edf1] px-5 py-3.5 text-xl sm:text-[25px] font-bold leading-[1.2] mb-4">
                    ¿Qué es el BOE?
                </div>
                <p class="text-[#142c3e] text-[15px] sm:text-base leading-[1.6] mb-6">
                    El <strong>BOLETÍN OFICIAL ELECTRÓNICO (BOE)</strong> es la plataforma Web para la gestión de publicaciones del
                    <strong>Boletín Oficial del Gobierno de la Provincia de Córdoba.</strong> La misma permite gestionar el envío de las publicaciones o edictos desde cualquier computadora con Internet y abonar con los medios de pagos electrónicos habilitados (Red Link) o con los medios tradicionales como Pago Fácil – Rapi Pago, Bancor, entre otros.
                </p>

                <!-- Bloque 2: ¿Querés publicar en el BOE? -->
                <div class="bg-[#142c3e] text-[#e9edf1] px-5 py-3.5 text-xl sm:text-[25px] font-bold leading-[1.2] mb-4">
                    ¿Querés publicar en el BOE?
                </div>
                <p class="text-[#142c3e] text-[15px] sm:text-base leading-[1.6] mb-3">
                    La aplicación de Cidi te permite ingresar a <strong>Gestión BOE</strong> para así poder hacer el envío de las publicaciones o edictos. Tenes que estar registrado como <strong>CIUDADANO DIGITAL</strong> con el <strong>Nivel de seguridad 2 – Verificado.</strong>
                </p>
                <p class="text-[#142c3e] text-[15px] sm:text-base leading-[1.6] mb-6">
                    Descargá la aplicación de Cidi en el celular para poder hacer la verificación correctamente.
                    <a
                        href="https://cidi.cba.gov.ar/portal-publico/"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="font-bold italic underline hover:text-[#EF7C53] transition-colors ml-1"
                    >
                        Obtener Ciudadano Digital
                    </a>
                </p>

                <!-- 3 Botones Ancla de Navegación Rápida -->
                <div class="flex flex-col gap-4 mb-7">
                    <button
                        v-for="acceso in Accesos_Rapidos"
                        :key="acceso.destino"
                        type="button"
                        @click="Ir_A_Seccion(acceso.destino)"
                        class="w-full bg-[#326176] hover:bg-[#274e60] text-[#f3f6ff] px-5 py-3.5 text-lg sm:text-[23px] font-bold leading-[1.2] text-left transition-colors cursor-pointer"
                    >
                        {{ acceso.titulo }}
                    </button>
                </div>

                <!-- 5 Tarjetas de Secciones del Boletín -->
                <div class="flex flex-col gap-5 mb-9">
                    <div
                        v-for="seccion in Tarjetas_Secciones"
                        :key="seccion.numero"
                        class="bg-[#142c3e] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
                    >
                        <div class="w-full sm:w-[42%] flex justify-center shrink-0">
                            <img
                                :src="seccion.imagen"
                                :alt="`Sección ${seccion.numero}`"
                                @error="(e) => e.target.src = seccion.imagenFallback"
                                class="w-[240px] sm:w-[260px] h-auto object-contain"
                            />
                        </div>

                        <div class="w-full sm:w-[58%] flex flex-col justify-between">
                            <p class="text-[#e9edf1] text-sm sm:text-[15px] leading-[1.55] text-center mb-3">
                                {{ seccion.descripcion }}
                            </p>
                            <div class="text-right">
                                <button
                                    type="button"
                                    @click="Ir_A_Seccion(seccion.destino)"
                                    class="text-white hover:text-[#EF7C53] text-sm font-bold underline cursor-pointer transition-colors"
                                >
                                    Ver mas
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= SECCIÓN ANCLA 1: EMPLEADOS DE GOBIERNO ================= -->
                <section id="empleados" class="scroll-mt-6 mb-8">
                    <h2 class="bg-[#abb7c2]/45 text-[#142c3e] px-5 py-3.5 text-xl sm:text-[24px] font-bold leading-[1.2] mb-5">
                        ¿Sos empleado de Gobierno de la Provincia de Córdoba?
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#326176] text-[15px] leading-[1.6]">
                        <!-- Columna Izquierda -->
                        <div class="flex flex-col gap-4">
                            <p>
                                Debés validar tu usuario para poder realizar una publicación.
                            </p>
                            <div>
                                <p class="font-bold uppercase">¿CÓMO HACERLO?</p>
                                <p>
                                    Enviá un mail a
                                    <a href="mailto:boe@cba.gov.ar" class="underline font-semibold hover:text-[#EF7C53]">boe@cba.gov.ar</a>
                                    para solicitudes de alta y baja de usuarios, por el Jefe Responsable (Director General) del Área de Despacho, Área de Compras o Áreas de R.R.H.H.
                                </p>
                            </div>
                        </div>

                        <!-- Columna Derecha -->
                        <div class="flex flex-col gap-3">
                            <h3 class="font-bold text-base sm:text-lg leading-snug flex items-start gap-2">
                                <span class="text-[#ff6900] text-2xl leading-none shrink-0">📌</span>
                                <span>COSAS A TENER EN CUENTA AL MOMENTO DE PUBLICAR</span>
                            </h3>

                            <p class="font-bold mt-1">LEGISLACIÓN Y NORMATIVAS</p>
                            <ul class="flex flex-col gap-1.5">
                                <li>• Tipo, fecha y número de Normativa.</li>
                                <li>• Adjuntar Pdf. original con el protocolizado y la firma digital u ológrafa.</li>
                                <li>• No te olvides de identificar anexos y cargarlos en Pdf.</li>
                                <li>• Cargar texto de normativa igual al original.</li>
                                <li>• Tener en cuenta que los cuadros se rompen, se debe marcar ubicación en el texto de corrido y adjuntarlo en formato Word.</li>
                            </ul>

                            <p class="font-bold mt-2">SUBASTAS ELECTRÓNICAS</p>
                            <ul class="flex flex-col gap-1.5">
                                <li>• Enviar tabla en formato jpg.</li>
                                <li>• Descargar modelo de tabla.</li>
                            </ul>
                        </div>
                    </div>

                    <div class="text-right mt-5">
                        <button
                            type="button"
                            @click="Ir_A_Seccion('inicio')"
                            class="text-[#142c3e] hover:text-[#EF7C53] text-sm font-bold underline cursor-pointer transition-colors"
                        >
                            Volver al inicio
                        </button>
                    </div>
                </section>

                <!-- ================= SECCIÓN ANCLA 2: NO EMPLEADOS DE GOBIERNO ================= -->
                <section id="noempleados" class="scroll-mt-6 mb-8">
                    <h2 class="bg-[#abb7c2]/45 text-[#142c3e] px-5 py-3.5 text-xl sm:text-[24px] font-bold leading-[1.2] mb-5">
                        ¿No sos empleado de Gobierno de la Provincia de Córdoba?
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#326176] text-[15px] leading-[1.6]">
                        <!-- Columna Izquierda -->
                        <ul class="flex flex-col gap-3">
                            <li>
                                • <strong>JUZGADOS:</strong> Validación de usuarios, altas, baja y cambios por mail de Juez o Secretario a
                                <a href="mailto:boe@cba.gov.ar" class="underline font-semibold hover:text-[#EF7C53]">boe@cba.gov.ar</a>.
                            </li>
                            <li>
                                • <strong>PROFESIONAL DE CÓRDOBA – Matriculado en el Colegio de Abogados:</strong> Deberá enviar mail al colegio para que ellos le den de alta al usuario.
                            </li>
                            <li>
                                • <strong>PROFESIONAL DE CÓRDOBA – Matriculado en el Colegio de Contadores y Martilleros:</strong> Es automático.
                            </li>
                            <li>
                                • <strong>PROFESIONAL DE FUERA DE LA PROVINCIA:</strong> Deberá comunicarse vía mail al
                                <a href="mailto:boe@cba.gov.ar" class="underline font-semibold hover:text-[#EF7C53]">boe@cba.gov.ar</a>.
                                Por favor incluir: Nº de CUIT, Colegio al cuál esta matriculado y Nº de Matrícula.
                            </li>
                            <li>
                                • <strong>NO PROFESIONALES:</strong> Deberá comunicarse vía mail al
                                <a href="mailto:boe@cba.gov.ar" class="underline font-semibold hover:text-[#EF7C53]">boe@cba.gov.ar</a>
                                o por teléfono Celular (0351) 158681715 o (0351) 153508565
                            </li>
                        </ul>

                        <!-- Columna Derecha -->
                        <div class="flex flex-col gap-3">
                            <h3 class="font-bold text-base sm:text-lg leading-snug flex items-start gap-2">
                                <span class="text-[#ff6900] text-2xl leading-none shrink-0">📌</span>
                                <span>COSAS A TENER EN CUENTA AL MOMENTO DE PUBLICAR</span>
                            </h3>

                            <ul class="flex flex-col gap-2">
                                <li>
                                    <strong>•</strong> El texto se agrega de corrido y el valor depende de la cantidad de caracteres, la urgencia y la cantidad de días de publicación.
                                </li>
                                <li>
                                    <strong>•</strong> No se publicarán actos, avisos, documentación e información sin que se acredite en forma previa el pago de los valores establecidos legalmente para su publicación.
                                </li>
                                <li>
                                    <strong>•</strong> En las publicaciones 24 hs., con el fin de garantizar la publicación en la fecha deseada puede recurrir a la opción «informar pago» dentro del BOE y completar «número de liquidación», «fecha de pago» y «medio de pago».
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div class="text-right mt-5">
                        <button
                            type="button"
                            @click="Ir_A_Seccion('inicio')"
                            class="text-[#142c3e] hover:text-[#EF7C53] text-sm font-bold underline cursor-pointer transition-colors"
                        >
                            Volver al inicio
                        </button>
                    </div>
                </section>

                <!-- ================= SECCIÓN ANCLA 3: MUNICIPALIDADES Y COMUNAS ================= -->
                <section id="munycom" class="scroll-mt-6 mb-6">
                    <h2 class="bg-[#abb7c2]/45 text-[#142c3e] px-5 py-3.5 text-xl sm:text-[24px] font-bold leading-[1.2] mb-5">
                        ¿Pertenecés a algún Municipio o Comuna de la Provincia de Córdoba?
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#326176] text-[15px] leading-[1.6]">
                        <!-- Columna Izquierda -->
                        <div class="flex flex-col gap-3.5">
                            <p>
                                <strong>IMPORTANTE:</strong> Tenés que estar registrado como <strong>CIUDADANO DIGITAL</strong> con el <strong>Nivel de seguridad 2 – Verificado.</strong>
                            </p>

                            <p>
                                Descargá la aplicación de Cidi en el celular para poder hacer la verificación correctamente.
                                <a
                                    href="https://cidi.cba.gov.ar/portal-publico/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="font-bold underline hover:text-[#EF7C53] transition-colors ml-1"
                                >
                                    Obtener Ciudadano Digital
                                </a>
                            </p>

                            <p class="font-bold">¿TENÉS CONVENIO CON EL BOE?</p>
                            <p>
                                <a
                                    href="https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/09/LISTADO-DE-MUNICIPALIDADES-CON-CONVENIO-1.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="font-bold italic underline text-[#142c3e] hover:text-[#EF7C53] transition-colors"
                                >
                                    (Hacé clic y revisá el listado de Municipalidades y Comunas que ya tienen convenio)
                                </a>
                            </p>

                            <p class="font-bold">¿CÓMO REALIZAR UN CONVENIO CON EL BOE?</p>
                            <div class="flex flex-col gap-1.5">
                                <p>
                                    Deberá enviar mail a
                                    <a href="mailto:boe@cba.gov.ar" class="underline font-semibold hover:text-[#EF7C53]">boe@cba.gov.ar</a>
                                    que incluya:
                                </p>
                                <p>
                                    • Convenio – con membrete oficial, firmado por el intendente, escaneado “cuidando la calidad y el formato”.
                                    <a
                                        href="https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/Convenio-Fiscalia-Municipio-Boletin-Oficial.doc"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="font-bold italic underline text-[#142c3e] hover:text-[#EF7C53] transition-colors"
                                    >
                                        (Hacé clic y descargá el modelo del convenio)
                                    </a>
                                </p>
                                <p>• Acta de proclamación.</p>
                                <p>
                                    • Nota para designación de usuarios firmada por el Intendente.
                                    <a
                                        href="https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/nota-autorizacion-usuarios.docx"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="font-bold italic underline text-[#142c3e] hover:text-[#EF7C53] transition-colors"
                                    >
                                        (Hacé clic y descargá el modelo de nota)
                                    </a>
                                </p>
                            </div>

                            <p class="font-bold">¿LA MUNICIPALIDAD O COMUNA QUE YA TIENE UN CONVENIO?</p>
                            <p>
                                En el caso de que ya se haya realizado el convenio, solo se deberá validar usuarios: <strong>¿CÓMO VALIDAR USUARIOS?</strong>
                            </p>
                            <div class="flex flex-col gap-1.5">
                                <p>
                                    Deberá enviar mail a
                                    <a href="mailto:boe@cba.gov.ar" class="underline font-semibold hover:text-[#EF7C53]">boe@cba.gov.ar</a>
                                    que incluya:
                                </p>
                                <p>• Acta de proclamación.</p>
                                <p>
                                    • Nota para designar nuevos usuarios y realizar la baja de usuarios anteriores firmada por el Intendente.
                                    <a
                                        href="https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/nota-autorizacion-usuarios.docx"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="font-bold italic underline text-[#142c3e] hover:text-[#EF7C53] transition-colors"
                                    >
                                        (Hacé clic y descargá el modelo de nota)
                                    </a>
                                </p>
                            </div>
                        </div>

                        <!-- Columna Derecha -->
                        <div class="flex flex-col gap-3">
                            <h3 class="font-bold text-base sm:text-lg leading-snug flex items-start gap-2">
                                <span class="text-[#ff6900] text-2xl leading-none shrink-0">📌</span>
                                <span>COSAS A TENER EN CUENTA AL MOMENTO DE PUBLICAR</span>
                            </h3>

                            <p class="font-bold mt-1">LEGISLACIÓN Y NORMATIVAS</p>
                            <ul class="flex flex-col gap-1.5">
                                <li><strong>•</strong> Tipo, fecha y número de Normativa.</li>
                                <li><strong>•</strong> Adjuntar Pdf. original con el protocolizado y la firma digital u ológrafa.</li>
                                <li><strong>•</strong> No te olvides de identificar anexos y cargarlos en Pdf.</li>
                                <li><strong>•</strong> Cargar texto de normativa igual al original.</li>
                                <li><strong>•</strong> Tener en cuenta que los cuadros se rompen, se debe marcar ubicación en el texto de corrido y adjuntarlo en formato Word.</li>
                            </ul>

                            <p class="font-bold mt-2">LICITACIONES / CONCURSO DE PRECIOS</p>
                            <ul class="flex flex-col gap-1.5">
                                <li>
                                    <strong>•</strong> En el caso de enviar <strong>imagen o cuadro</strong> se solicita, identificar el rubro correspondiente y adjuntar el archivo en formato jpg.
                                </li>
                                <li>
                                    <strong>•</strong> En el caso de <strong>Texto de corrido</strong> se solicita, identificar el rubro correspondiente. Y no dejar espacios.
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div class="text-right mt-5">
                        <button
                            type="button"
                            @click="Ir_A_Seccion('inicio')"
                            class="text-[#142c3e] hover:text-[#EF7C53] text-sm font-bold underline cursor-pointer transition-colors"
                        >
                            Volver al inicio
                        </button>
                    </div>
                </section>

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
                    <button
                        type="button"
                        @click="Ir_A_Seccion('inicio')"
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

    // ----- Accesos Rápidos ----- //
    const Accesos_Rapidos = [
        {
            titulo: '¿Sos empleado de Gobierno de la Provincia de Córdoba?',
            destino: 'empleados'
        },
        {
            titulo: '¿No sos empleado de Gobierno de la Provincia de Córdoba?',
            destino: 'noempleados'
        },
        {
            titulo: '¿Pertenecés a algún Municipio o Comuna de la Provincia de Córdoba?',
            destino: 'munycom'
        }
    ]

    // ----- Tarjetas de las 5 Secciones ----- //
    const Tarjetas_Secciones = [
        {
            numero: 1,
            imagen: '/Imagenes_Boletin/1-seccion.png',
            imagenFallback: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/1-seccion.png',
            descripcion: 'Legislaciones y Normativa del Gobierno de la Provincia de Córdoba: Leyes, Decretos y Resoluciones.',
            destino: 'empleados'
        },
        {
            numero: 2,
            imagen: '/Imagenes_Boletin/2-seccion-1.png',
            imagenFallback: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/2-seccion-1.png',
            descripcion: 'Declaratorias de Herederos, Citaciones, Remates, Concursos y Quiebras, Cancelaciones de Documentos, Notificaciones, Sentencias, Sumarias, Usucapiones, entre otros.',
            destino: 'noempleados'
        },
        {
            numero: 3,
            imagen: '/Imagenes_Boletin/3-seccion.png',
            imagenFallback: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/3-seccion.png',
            descripcion: 'Sociedades, Personas Jurídicas, Asambleas, Fondos De Comercio.',
            destino: 'noempleados'
        },
        {
            numero: 4,
            imagen: '/Imagenes_Boletin/4-seccion.png',
            imagenFallback: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/4-seccion.png',
            descripcion: 'Licitaciones, Subastas Electrónicas, Compulsas, Convocatorias, Partidos Políticos, Notificaciones.',
            destino: 'empleados'
        },
        {
            numero: 5,
            imagen: '/Imagenes_Boletin/5-seccion.png',
            imagenFallback: 'https://boletinoficial.cba.gov.ar/wp-content/4p96humuzp/2026/04/5-seccion.png',
            descripcion: 'Ordenanzas, Decretos, Resoluciones, Licitaciones, Notificaciones, Citaciones.',
            destino: 'munycom'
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

    // ----- Funciones de Navegación ----- //
    const Ir_A_Seccion = (id) => {
        const elemento = document.getElementById(id)
        if (elemento) {
            elemento.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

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