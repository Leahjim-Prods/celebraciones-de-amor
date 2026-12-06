/* ==========================================
   LEAHJIM PRODS
   COTIZADOR INTERACTIVO
========================================== */

(() => {

    "use strict";


    /* ==========================================
       1. CONFIGURACIÓN GENERAL
    ========================================== */

    const PHONE = "51900844190";


    /* ==========================================
       2. ELEMENTOS DEL DOM
    ========================================== */

    const packageButtons = [
        ...document.querySelectorAll(".package-select")
    ];

    const extras = [
        ...document.querySelectorAll(".addon input")
    ];

    const packageName = document.getElementById("quote-package");

    const basePrice = document.getElementById("base-price");

    const extrasPrice = document.getElementById("extras-price");

    const totalPrice = document.getElementById("total-price");

    const selectedExtras = document.getElementById("selected-extras");

    const eventType = document.getElementById("event-type");

    const whatsappButton = document.getElementById("quote-whatsapp");


    /* ==========================================
       3. ESTADO DEL PAQUETE SELECCIONADO
    ========================================== */

    let selected = null;


    /* ==========================================
       4. FORMATO DE PRECIOS
    ========================================== */

    const money = value => {

        return `S/ ${Number(value).toLocaleString("es-PE")}`;

    };


    /* ==========================================
       5. OBTENER ADICIONALES SELECCIONADOS
    ========================================== */

    function chosenExtras() {

        return extras
            .filter(item => item.checked)
            .map(item => ({

                name: item.dataset.title,

                price: Number(item.dataset.price || 0)

            }));

    }


    /* ==========================================
       6. ACTUALIZAR COTIZACIÓN
    ========================================== */

    function updateQuote() {

        const chosen = chosenExtras();

        const extrasTotal = chosen.reduce(
            (sum, item) => sum + item.price,
            0
        );

        const base = selected ? selected.price : 0;


        /* Nombre del paquete */

        packageName.textContent = selected
            ? `Paquete ${selected.name}`
            : "Selecciona un paquete";


        /* Precios */

        basePrice.textContent = money(base);

        extrasPrice.textContent = money(extrasTotal);

        totalPrice.textContent = money(base + extrasTotal);


        /* Lista de adicionales */

        selectedExtras.textContent = chosen.length

            ? chosen
                .map(item => `${item.name} (${money(item.price)})`)
                .join(" · ")

            : "Aún no has seleccionado adicionales.";


        /* Estado del botón de WhatsApp */

        whatsappButton.disabled = !selected;

        whatsappButton.style.opacity = selected ? "1" : ".55";

    }


    /* ==========================================
       7. SELECCIÓN DE PAQUETES
    ========================================== */

    packageButtons.forEach(button => {

        button.addEventListener("click", () => {

            /* Guardar paquete seleccionado */

            selected = {

                name: button.dataset.package,

                price: Number(button.dataset.price)

            };


            /* Actualizar botones */

            packageButtons.forEach(item => {

                item.classList.toggle(
                    "is-selected",
                    item === button
                );

                item.innerHTML = item === button

                    ? '<i class="ti ti-check"></i> Paquete seleccionado'

                    : `<i class="ti ti-check"></i> Elegir ${item.dataset.package}`;

            });


            /* Actualizar cotización */

            updateQuote();


            /* Desplazarse a los adicionales */

            document
                .getElementById("adicionales")
                .scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

        });

    });


    /* ==========================================
       8. ACTUALIZACIÓN DE ADICIONALES
    ========================================== */

    extras.forEach(item => {

        item.addEventListener("change", updateQuote);

    });


    /* ==========================================
       9. GENERAR COTIZACIÓN POR WHATSAPP
    ========================================== */

    whatsappButton.addEventListener("click", () => {


        /* Verificar que exista un paquete seleccionado */

        if (!selected) {

            document
                .getElementById("paquetes")
                .scrollIntoView({

                    behavior: "smooth"

                });

            return;

        }


        /* Obtener adicionales */

        const chosen = chosenExtras();


        /* Calcular precios */

        const extrasTotal = chosen.reduce(

            (sum, item) => sum + item.price,

            0

        );

        const total = selected.price + extrasTotal;


        /* Preparar texto de adicionales */

        const extrasText = chosen.length

            ? chosen
                .map(item => `• ${item.name}: ${money(item.price)}`)
                .join("\n")

            : "• Sin adicionales";


        /* Construir mensaje */

        const message = [

            "Hola Leahjim Prods, quisiera solicitar una cotización para mi celebración.",

            "",

            `Celebración: ${eventType.value}`,

            `Paquete: ${selected.name} — ${money(selected.price)}`,

            "",

            "Adicionales:",

            extrasText,

            "",

            `Total estimado: ${money(total)}`,

            "Movilidad: por cotizar según ubicación.",

            "",

            "Quisiera consultar disponibilidad y coordinar los detalles. ¡Gracias!"

        ].join("\n");


        /* Abrir WhatsApp */

        window.open(

            `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,

            "_blank",

            "noopener,noreferrer"

        );

    });


    /* ==========================================
       10. INICIALIZACIÓN
    ========================================== */

    updateQuote();


})();
