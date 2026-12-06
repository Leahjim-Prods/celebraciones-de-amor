
/* =========================================
   CONFIGURACIÓN GENERAL
========================================= */

const WHATSAPP_NUMBER = "51900844190";

let selectedPackage = null;
let selectedPrice = 0;


/* =========================================
   ELEMENTOS DEL COTIZADOR
========================================= */

const packageName = document.getElementById("quote-package");
const basePrice = document.getElementById("base-price");
const extrasPrice = document.getElementById("extras-price");
const totalPrice = document.getElementById("total-price");
const selectedExtras = document.getElementById("selected-extras");

const eventType = document.getElementById("event-type");
const whatsappButton = document.getElementById("quote-whatsapp");

const packageButtons = document.querySelectorAll(".package-select");
const checkboxes = document.querySelectorAll(".addon input");


/* =========================================
   FORMATO DE PRECIOS
========================================= */

function money(value) {
    return `S/ ${Number(value).toLocaleString("es-PE")}`;
}


/* =========================================
   OBTENER ADICIONALES SELECCIONADOS
========================================= */

function getSelectedExtras() {

    return Array.from(checkboxes)
        .filter(item => item.checked)
        .map(item => ({
            name: item.dataset.title,
            price: Number(item.dataset.price)
        }));

}


/* =========================================
   ACTUALIZAR COTIZACIÓN
========================================= */

function updateQuote() {

    const chosenExtras = getSelectedExtras();

    const extrasTotal = chosenExtras.reduce(
        (sum, item) => sum + item.price,
        0
    );

    const total = selectedPrice + extrasTotal;


    // Precio del paquete

    basePrice.textContent = money(selectedPrice);


    // Precio de adicionales

    extrasPrice.textContent = money(extrasTotal);


    // Total estimado

    totalPrice.textContent = money(total);


    // Lista de adicionales

    if (chosenExtras.length > 0) {

        selectedExtras.textContent = chosenExtras
            .map(item => `${item.name} (${money(item.price)})`)
            .join(" · ");

    } else {

        selectedExtras.textContent =
            "Aún no has seleccionado adicionales.";

    }

}


/* =========================================
   SELECCIONAR PAQUETE
========================================= */

function choosePackage(name, price) {

    selectedPackage = name;
    selectedPrice = Number(price);

    packageName.textContent = name;

    updateQuote();

    // Desplazarse hacia el cotizador

    document.getElementById("adicionales").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =========================================
   EVENTOS DE LOS BOTONES DE PAQUETES
========================================= */

packageButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.package;
        const price = button.dataset.price;

        choosePackage(name, price);

    });

});


/* =========================================
   EVENTOS DE LOS ADICIONALES
========================================= */

checkboxes.forEach(checkbox => {

    checkbox.addEventListener("change", updateQuote);

});


/* =========================================
   GENERAR COTIZACIÓN POR WHATSAPP
========================================= */

whatsappButton.addEventListener("click", () => {

    // Validar que se haya elegido un paquete

    if (!selectedPackage) {

        alert(
            "Primero selecciona uno de nuestros paquetes para preparar tu cotización."
        );

        document.getElementById("paquetes").scrollIntoView({
            behavior: "smooth"
        });

        return;

    }


    // Obtener adicionales

    const chosenExtras = getSelectedExtras();

    const extrasTotal = chosenExtras.reduce(
        (sum, item) => sum + item.price,
        0
    );


    // Preparar texto de adicionales

    const extrasText = chosenExtras.length > 0

        ? chosenExtras
            .map(item => `- ${item.name}: ${money(item.price)}`)
            .join("\n")

        : "Sin adicionales";


    // Calcular total

    const total = selectedPrice + extrasTotal;


    // Obtener tipo de celebración

    const celebration = eventType.value;


    // Construir mensaje

    const message = `
Hola Leahjim Prods, quisiera solicitar una cotización.

TIPO DE CELEBRACIÓN:
${celebration}

PAQUETE SELECCIONADO:
${selectedPackage} (${money(selectedPrice)})

ADICIONALES:
${extrasText}

RESUMEN:
Paquete: ${money(selectedPrice)}
Adicionales: ${money(extrasTotal)}
TOTAL ESTIMADO: ${money(total)}

IMPORTANTE:
La movilidad se cobra por separado.
No está incluida en el total estimado y se cotiza según la ubicación del evento.

Quisiera consultar la disponibilidad de mi fecha.

¡Muchas gracias!
    `.trim();


    // Abrir WhatsApp

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener");

});


/* =========================================
   INICIALIZAR COTIZADOR
========================================= */

updateQuote();
