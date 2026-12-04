document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú móvil principal
    const btnMenu = document.getElementById('btn-menu');
    const menuPrincipal = document.getElementById('menu-principal');

    if (btnMenu && menuPrincipal) {
        btnMenu.addEventListener('click', () => {
            menuPrincipal.classList.toggle('abierto');
        });
    }

    // 2. Submenús desplegables al hacer clic en dispositivos móviles
    const itemsConSubmenu = document.querySelectorAll('.tiene-submenu > a');
    itemsConSubmenu.forEach(enlace => {
        enlace.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
                const padre = enlace.parentElement;
                if (!padre.classList.contains('submenu-abierto')) {
                    e.preventDefault();
                    document.querySelectorAll('.tiene-submenu').forEach(el => el.classList.remove('submenu-abierto'));
                    padre.classList.add('submenu-abierto');
                }
            }
        });
    });

    // 3. Sistema de pestañas interactivas en páginas internas (PEI y Oferta Académica)
    const botonesPestana = document.querySelectorAll('.btn-pestana');
    const panelesPei = document.querySelectorAll('.panel-pei');

    function activarPestana(idObjetivo) {
        const panelDestino = document.getElementById(idObjetivo);
        const botonDestino = document.querySelector(`.btn-pestana[data-objetivo="${idObjetivo}"]`);
        if (!panelDestino || !botonDestino) return;

        botonesPestana.forEach(b => b.classList.remove('activo'));
        panelesPei.forEach(p => p.classList.remove('activo'));

        botonDestino.classList.add('activo');
        panelDestino.classList.add('activo');
    }

    botonesPestana.forEach(boton => {
        boton.addEventListener('click', () => {
            activarPestana(boton.dataset.objetivo);
        });
    });

    // Enlaces internos del submenú que abren pestañas específicas
    document.querySelectorAll('[data-tab-link]').forEach(enlace => {
        enlace.addEventListener('click', () => {
            activarPestana(enlace.dataset.tabLink);
            if (menuPrincipal) menuPrincipal.classList.remove('abierto');
        });
    });

    // Detectar ancla (#) en la URL al cargar la página para abrir la pestaña correspondiente
    const mapaAnclas = {
        '#horizonte': 'panel-horizonte',
        '#modelo': 'panel-modelo',
        '#historia': 'panel-historia',
        '#sedes': 'panel-sedes',
        '#gobierno': 'panel-gobierno',
        '#preescolar': 'panel-niveles',
        '#primaria': 'panel-niveles',
        '#secundaria': 'panel-niveles',
        '#nocturna': 'panel-niveles',
        '#siee': 'panel-siee'
    };

    if (window.location.hash && mapaAnclas[window.location.hash]) {
        activarPestana(mapaAnclas[window.location.hash]);
    }

    
     // 4. Formulario funcional de Admisiones con envío real a correo electrónico
    const CORREO_DESTINO = "admisiones.ieciudaddetunja@gmail.com"; // <-- Reemplaza por el correo que acabas de crear

    const formAdmisiones = document.getElementById('form-admisiones');
    const cajaRespuesta = document.getElementById('respuesta-admisiones');
    const btnEnviar = document.getElementById('btn-enviar-admisiones');

    if (formAdmisiones && cajaRespuesta) {
        formAdmisiones.addEventListener('submit', async (e) => {
            e.preventDefault();

            const tipo = document.getElementById('tipo-solicitud').value;
            const estudiante = document.getElementById('nombre-estudiante').value.trim();
            const grado = document.getElementById('grado-aspirado').value;
            const sede = document.getElementById('sede-preferencia').value;
            const acudiente = document.getElementById('nombre-acudiente').value.trim();
            const radicado = 'IECT-' + Math.floor(100000 + Math.random() * 900000);

            btnEnviar.disabled = true;
            btnEnviar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando solicitud...';

            try {
                const respuesta = await fetch(`https://formsubmit.co/ajax/${CORREO_DESTINO}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        _subject: `Nueva Solicitud de Cupo #${radicado} - ${estudiante}`,
                        Numero_Radicado: radicado,
                        Tipo_de_Tramite: tipo,
                        Nombre_Estudiante: estudiante,
                        Grado_o_Ciclo: grado,
                        Sede_y_Jornada: sede,
                        Acudiente_y_Telefono: acudiente,
                        _template: "table"
                    })
                });

                if (respuesta.ok) {
                    cajaRespuesta.style.display = 'block';
                    cajaRespuesta.innerHTML = `
                        <h4><i class="fa-solid fa-circle-check"></i> Solicitud Enviada al Correo Institucional — Radicado #${radicado}</h4>
                        <p><strong>Trámite:</strong> ${tipo}</p>
                        <p><strong>Estudiante:</strong> ${estudiante} (${grado})</p>
                        <p><strong>Sede / Jornada:</strong> ${sede}</p>
                        <p><strong>Acudiente:</strong> ${acudiente}</p>
                        <p style="margin-top:0.6rem; font-size:0.9rem;">La información ya fue remitida a la Secretaría Académica. Conserva este número de radicado.</p>
                    `;
                    formAdmisiones.reset();
                } else {
                    alert("No se pudo enviar el correo en este momento. Intenta nuevamente.");
                }
            } catch (error) {
                alert("Error de conexión al intentar enviar la solicitud.");
            } finally {
                btnEnviar.disabled = false;
                btnEnviar.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar Solicitud y Generar Radicado';
            }
        });
    }
     // 5. Enlaces centralizados a carpetas de Google Drive (Edita aquí los enlaces cuando crees las carpetas)
    const ENLACES_DRIVE = {
        PEI: "https://drive.google.com/",
        SIEE: "https://drive.google.com/",
        MANUAL: "https://drive.google.com/",
        PLANES_AREA: "https://drive.google.com/",
        PLANES_CLASE: "https://drive.google.com/",
        FORMATOS_PIAR: "https://drive.google.com/",
        PMI_POA: "https://drive.google.com/",
        FINANCIERA: "https://drive.google.com/",
        CRONOGRAMA: "https://drive.google.com/"
    };

    document.querySelectorAll('[data-drive-key]').forEach(botonDrive => {
        const clave = botonDrive.getAttribute('data-drive-key');
        if (ENLACES_DRIVE[clave]) {
            botonDrive.href = ENLACES_DRIVE[clave];
        }
    });

    // 6. Buscador y filtros en tiempo real del Repositorio Documental
    const inputBuscador = document.getElementById('buscador-documentos');
    const botonesFiltro = document.querySelectorAll('.btn-filtro');
    const tarjetasDocs = document.querySelectorAll('.tarjeta-documento');

    if (inputBuscador && tarjetasDocs.length > 0) {
        let categoriaActual = 'todos';

        function filtrarDocumentos() {
            const texto = inputBuscador.value.toLowerCase().trim();
            tarjetasDocs.forEach(tarjeta => {
                const contenido = tarjeta.textContent.toLowerCase();
                const categoriaTarjeta = tarjeta.getAttribute('data-categoria');
                const coincideTexto = contenido.includes(texto);
                const coincideCategoria = (categoriaActual === 'todos' || categoriaTarjeta === categoriaActual);

                tarjeta.style.display = (coincideTexto && coincideCategoria) ? 'flex' : 'none';
            });
        }

        inputBuscador.addEventListener('input', filtrarDocumentos);

        botonesFiltro.forEach(btn => {
            btn.addEventListener('click', () => {
                botonesFiltro.forEach(b => b.classList.remove('activo'));
                btn.classList.add('activo');
                categoriaActual = btn.getAttribute('data-categoria');
                filtrarDocumentos();
            });
        });
    }
});
