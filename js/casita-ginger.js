document.addEventListener("DOMContentLoaded", () => {
    const WHATSAPP_NUMERO = "56976615854";
    const CORREO_CONTACTO = "Fabiola.Avendano@gmail.com";
    const STORAGE_KEY_CARRITO = "casita_ginger_carrito_v1";

    function construirUrlWhatsApp(texto) {
        return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
    }

    function construirUrlMailto(asunto, cuerpo) {
        return `mailto:${CORREO_CONTACTO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    }

    // 1) Evento 'change': mostrar valor de referencia según opción elegida
    const selectProducto = document.getElementById("producto-pedido");
    const estimadoProducto = document.getElementById("estimado-producto");

    const referenciasPrecio = {
        "Torta Amor (20 pers.)": "Referencia: $30.000 (20 personas)",
        "Torta Amor (30 pers.)": "Referencia: $42.000 (30 personas)",
        "Torta Caluga (20 pers.)": "Referencia: $30.000 (20 personas)",
        "Torta Caluga (30 pers.)": "Referencia: $40.000 (30 personas)",
        "Torta Sra Ginger (20 pers.)": "Referencia: $32.000 (20 personas)",
        "Torta Sra Ginger (30 pers.)": "Referencia: $45.000 (30 personas)",
        "Galletas de Jengibre (Pack x6)": "Referencia: $6.000 (Pack x6 unidades)",
        "Alfajores Caseros (Unidad)": "Referencia: $1.500 (Unidad)",
        "Kuchen de Nuez y Manzana (Porción)": "Referencia: $3.500 (Porción)",
        "Consulta general": "Te responderemos con disponibilidad y detalle."
    };

    function actualizarReferenciaPrecio(valorSeleccionado) {
        if (!estimadoProducto) return;
        estimadoProducto.textContent =
            referenciasPrecio[valorSeleccionado] ||
            "Selecciona un producto para ver su valor de referencia.";
    }

    if (selectProducto) {
        actualizarReferenciaPrecio(selectProducto.value);
        selectProducto.addEventListener("change", (event) => {
            actualizarReferenciaPrecio(event.target.value);
        });
    }

    // 2) Evento 'click': filtrar tarjetas del catálogo por categoría
    const botonesFiltro = document.querySelectorAll(".filtro-btn");
    const tarjetasCatalogo = document.querySelectorAll(".item-catalogo");

    function filtrarCatalogo(categoria) {
        tarjetasCatalogo.forEach((tarjeta) => {
            const coincide = categoria === "todos" || tarjeta.dataset.categoria === categoria;
            tarjeta.classList.toggle("oculto", !coincide);
        });
    }

    botonesFiltro.forEach((boton) => {
        boton.addEventListener("click", () => {
            const categoria = boton.dataset.categoria;

            botonesFiltro.forEach((btn) => btn.classList.remove("active"));
            boton.classList.add("active");

            filtrarCatalogo(categoria);
        });
    });

    // 3) Evento 'submit': validar formulario, generar mailto/wa.me y mostrar resumen en el DOM
    const formPedido = document.getElementById("form-pedido-ginger");
    const resumenPedido = document.getElementById("resumen-pedido");

    function renderizarResumenPedido(datos) {
        if (!resumenPedido) return;

        const textoMensaje = [
            "Hola La Casita de Ginger, quiero enviar una consulta/pedido:",
            `Nombre: ${datos.nombre}`,
            `Correo: ${datos.correo}`,
            `Teléfono: ${datos.telefono}`,
            `Producto: ${datos.producto}`,
            `Detalle: ${datos.mensaje}`
        ].join("\n");

        const mailtoHref = construirUrlMailto(
            `Pedido / Consulta - ${datos.nombre}`,
            textoMensaje
        );
        const wspHref = construirUrlWhatsApp(textoMensaje);

        resumenPedido.classList.add("activo");
        resumenPedido.innerHTML = `
            <h4>Resumen de tu solicitud</h4>
            <p><strong>Nombre:</strong> ${datos.nombre}</p>
            <p><strong>Correo:</strong> ${datos.correo} · <strong>Teléfono:</strong> ${datos.telefono}</p>
            <p><strong>Producto:</strong> ${datos.producto}</p>
            <p><strong>Detalle:</strong> ${datos.mensaje}</p>
            <p>
                <a href="${mailtoHref}" class="btn boton-enviar enlace-wsp-confirmacion mr-2">Abrir en Correo (${CORREO_CONTACTO})</a>
                <a href="${wspHref}" target="_blank" rel="noopener noreferrer" class="btn boton-enviar enlace-wsp-confirmacion">Enviar por WhatsApp</a>
            </p>
        `;
    }

    if (formPedido && resumenPedido) {
        formPedido.addEventListener("submit", (event) => {
            event.preventDefault();

            const nombre = document.getElementById("nombre-cliente")?.value.trim() || "";
            const correo = document.getElementById("correo-cliente")?.value.trim() || "";
            const telefono = document.getElementById("telefono-cliente")?.value.trim() || "No indicado";
            const producto = selectProducto?.value || "No especificado";
            const mensaje = document.getElementById("mensaje-cliente")?.value.trim() || "";

            if (!nombre || !correo || !mensaje) {
                resumenPedido.classList.add("activo");
                resumenPedido.innerHTML = "<p><strong>Faltan datos:</strong> completa nombre, correo y mensaje.</p>";
                return;
            }

            renderizarResumenPedido({ nombre, correo, telefono, producto, mensaje });
            formPedido.reset();
            actualizarReferenciaPrecio("");
        });
    }

    // 4) Carrito de compras, ventana flotante y simulación + enlace directo por WhatsApp
    function cargarCarritoInicial() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY_CARRITO);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            return [];
        }
    }

    function guardarCarrito() {
        try {
            localStorage.setItem(STORAGE_KEY_CARRITO, JSON.stringify(carrito));
        } catch (err) {
            // Ignorar errores de almacenamiento privado si ocurren
        }
    }

    let carrito = cargarCarritoInicial();

    function formatearCLP(valor) {
        return "$" + Number(valor || 0).toLocaleString("es-CL");
    }

    function crearInterfazCarrito() {
        if (document.getElementById("btn-carrito-flotante")) return;

        const btnFlotante = document.createElement("button");
        btnFlotante.type = "button";
        btnFlotante.id = "btn-carrito-flotante";
        btnFlotante.className = "btn-carrito-flotante";
        btnFlotante.textContent = "Carrito (0)";
        document.body.appendChild(btnFlotante);

        const overlay = document.createElement("div");
        overlay.id = "modal-carrito-overlay";
        overlay.className = "modal-carrito-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-labelledby", "titulo-modal-carrito");
        overlay.innerHTML = `
            <div class="modal-carrito-caja">
                <div class="modal-carrito-header">
                    <h3 id="titulo-modal-carrito">Tu Carrito · La Casita de Ginger</h3>
                    <button type="button" id="btn-cerrar-modal" class="btn-cerrar-modal" aria-label="Cerrar carrito">✕</button>
                </div>
                <div id="lista-items-carrito"></div>
                <p id="total-carrito" style="font-weight: bold; font-size: 1.1rem; margin-top: 12px;">Total estimado: $0</p>
                <form id="form-checkout-wsp" class="formulario-estilo" style="margin-top: 16px;">
                    <div>
                        <label for="wsp-nombre">Tu nombre:</label>
                        <input type="text" id="wsp-nombre" name="wspNombre" placeholder="Ej: Camila Soto" required>
                    </div>
                    <div>
                        <label for="wsp-telefono">Número de teléfono / WhatsApp:</label>
                        <input type="tel" id="wsp-telefono" name="wspTelefono" placeholder="Ej: +56 9 7661 5854" required>
                    </div>
                    <div>
                        <button type="submit" class="btn boton-enviar" style="width: 100%;">Solicitar contacto por WhatsApp</button>
                    </div>
                </form>
                <div id="confirmacion-wsp" style="display: none;"></div>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    function crearBotonVolverArriba() {
        if (document.getElementById("btn-volver-arriba")) return;

        const btnSubir = document.createElement("button");
        btnSubir.type = "button";
        btnSubir.id = "btn-volver-arriba";
        btnSubir.className = "btn-volver-arriba";
        btnSubir.setAttribute("aria-label", "Volver al inicio");
        btnSubir.title = "Volver al inicio";
        btnSubir.textContent = "↑";

        btnSubir.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        document.body.appendChild(btnSubir);
    }

    function renderizarCarrito() {
        const btnFlotante = document.getElementById("btn-carrito-flotante");
        const listaItems = document.getElementById("lista-items-carrito");
        const totalEl = document.getElementById("total-carrito");
        if (!btnFlotante || !listaItems || !totalEl) return;

        const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        const totalMonto = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

        btnFlotante.textContent = `Carrito (${totalUnidades})`;
        totalEl.textContent = `Total estimado: ${formatearCLP(totalMonto)}`;

        if (carrito.length === 0) {
            listaItems.innerHTML = "<p>Aún no has agregado productos al carrito.</p>";
            return;
        }

        listaItems.innerHTML = carrito
            .map(
                (item, index) => `
                <div class="item-carrito-fila">
                    <div>
                        <strong>${item.nombre}</strong><br>
                        <small>${formatearCLP(item.precio)} c/u</small>
                    </div>
                    <div class="controles-cantidad">
                        <button type="button" class="btn-cant btn-restar" data-index="${index}" aria-label="Restar unidad">-</button>
                        <span>${item.cantidad}</span>
                        <button type="button" class="btn-cant btn-sumar" data-index="${index}" aria-label="Sumar unidad">+</button>
                        <button type="button" class="btn-cant btn-quitar" data-index="${index}" aria-label="Quitar producto">✕</button>
                    </div>
                </div>
            `
            )
            .join("");
    }

    function agregarAlCarrito(nombre, precio) {
        const existente = carrito.find((item) => item.nombre === nombre);
        if (existente) {
            existente.cantidad += 1;
        } else {
            carrito.push({ nombre, precio: Number(precio) || 0, cantidad: 1 });
        }
        guardarCarrito();
        renderizarCarrito();
    }

    crearInterfazCarrito();
    renderizarCarrito();
    crearBotonVolverArriba();

    document.querySelectorAll(".btn-agregar-carrito").forEach((btn) => {
        btn.addEventListener("click", () => {
            agregarAlCarrito(btn.dataset.nombre, btn.dataset.precio);
            btn.textContent = "¡Agregado!";
            setTimeout(() => {
                btn.textContent = "Agregar al carrito";
            }, 900);
        });
    });

    const overlayModal = document.getElementById("modal-carrito-overlay");
    const btnAbrirCarrito = document.getElementById("btn-carrito-flotante");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal");
    const listaItemsCarrito = document.getElementById("lista-items-carrito");
    const formCheckoutWsp = document.getElementById("form-checkout-wsp");
    const confirmacionWsp = document.getElementById("confirmacion-wsp");

    function cerrarModalCarrito() {
        overlayModal?.classList.remove("abierto");
    }

    btnAbrirCarrito?.addEventListener("click", () => {
        if (confirmacionWsp) confirmacionWsp.style.display = "none";
        overlayModal?.classList.add("abierto");
    });

    btnCerrarModal?.addEventListener("click", cerrarModalCarrito);

    overlayModal?.addEventListener("click", (event) => {
        if (event.target === overlayModal) {
            cerrarModalCarrito();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && overlayModal?.classList.contains("abierto")) {
            cerrarModalCarrito();
        }
    });

    listaItemsCarrito?.addEventListener("click", (event) => {
        const target = event.target;
        const idx = Number(target.dataset?.index);
        if (Number.isNaN(idx) || !carrito[idx]) return;

        if (target.classList.contains("btn-sumar")) {
            carrito[idx].cantidad += 1;
        } else if (target.classList.contains("btn-restar")) {
            carrito[idx].cantidad -= 1;
            if (carrito[idx].cantidad <= 0) carrito.splice(idx, 1);
        } else if (target.classList.contains("btn-quitar")) {
            carrito.splice(idx, 1);
        }
        guardarCarrito();
        renderizarCarrito();
    });

    formCheckoutWsp?.addEventListener("submit", (event) => {
        event.preventDefault();
        const nombre = document.getElementById("wsp-nombre")?.value.trim() || "";
        const telefono = document.getElementById("wsp-telefono")?.value.trim() || "";

        if (!confirmacionWsp) return;

        if (carrito.length === 0) {
            confirmacionWsp.style.display = "block";
            confirmacionWsp.className = "confirmacion-wsp";
            confirmacionWsp.innerHTML = "<p><strong>Carrito vacío:</strong> agrega al menos un producto antes de enviar.</p>";
            return;
        }

        if (!nombre || !telefono) {
            confirmacionWsp.style.display = "block";
            confirmacionWsp.className = "confirmacion-wsp";
            confirmacionWsp.innerHTML = "<p><strong>Faltan datos:</strong> ingresa tu nombre y número de teléfono/WhatsApp.</p>";
            return;
        }

        const totalMonto = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
        const detalleProductos = carrito
            .map((item) => `<li>${item.cantidad}x ${item.nombre} (${formatearCLP(item.precio * item.cantidad)})</li>`)
            .join("");

        const resumenPlano = carrito
            .map((item) => `- ${item.cantidad}x ${item.nombre} (${formatearCLP(item.precio * item.cantidad)})`)
            .join("\n");

        const mensajeWsp = [
            "Hola La Casita de Ginger, quiero gestionar este pedido:",
            `Nombre: ${nombre}`,
            `Teléfono del cliente: ${telefono}`,
            resumenPlano,
            `Total estimado: ${formatearCLP(totalMonto)}`
        ].join("\n");

        const urlWsp = construirUrlWhatsApp(mensajeWsp);

        confirmacionWsp.style.display = "block";
        confirmacionWsp.className = "confirmacion-wsp";
        confirmacionWsp.innerHTML = `
            <h4>¡Solicitud registrada (simulación local)!</h4>
            <p>Gracias <strong>${nombre}</strong>. Nos pondremos en contacto contigo vía <strong>WhatsApp</strong> al número <strong>${telefono}</strong> para coordinar y gestionar tu pedido.</p>
            <ul style="padding-left: 18px; margin: 8px 0;">${detalleProductos}</ul>
            <p style="margin-bottom: 0;"><strong>Total estimado:</strong> ${formatearCLP(totalMonto)}</p>
            <a href="${urlWsp}" target="_blank" rel="noopener noreferrer" class="btn boton-enviar enlace-wsp-confirmacion">Abrir chat directo en WhatsApp (wa.me)</a>
        `;

        carrito = [];
        guardarCarrito();
        renderizarCarrito();
        formCheckoutWsp.reset();
    });
});