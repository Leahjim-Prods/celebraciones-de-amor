(() => {
  "use strict";
  const PHONE = "51900844190";
  const packageButtons = [...document.querySelectorAll(".package-select")];
  const extras = [...document.querySelectorAll(".addon input")];
  const packageName = document.getElementById("quote-package");
  const basePrice = document.getElementById("base-price");
  const extrasPrice = document.getElementById("extras-price");
  const totalPrice = document.getElementById("total-price");
  const selectedExtras = document.getElementById("selected-extras");
  const eventType = document.getElementById("event-type");
  const whatsappButton = document.getElementById("quote-whatsapp");
  let selected = null;

  const money = value => `S/ ${Number(value).toLocaleString("es-PE")}`;

  function chosenExtras() {
    return extras.filter(item => item.checked).map(item => ({
      name: item.dataset.title,
      price: Number(item.dataset.price || 0)
    }));
  }

  function updateQuote() {
    const chosen = chosenExtras();
    const extrasTotal = chosen.reduce((sum, item) => sum + item.price, 0);
    const base = selected ? selected.price : 0;
    packageName.textContent = selected ? `Paquete ${selected.name}` : "Selecciona un paquete";
    basePrice.textContent = money(base);
    extrasPrice.textContent = money(extrasTotal);
    totalPrice.textContent = money(base + extrasTotal);
    selectedExtras.textContent = chosen.length
      ? chosen.map(item => `${item.name} (${money(item.price)})`).join(" · ")
      : "Aún no has seleccionado adicionales.";
    whatsappButton.disabled = !selected;
    whatsappButton.style.opacity = selected ? "1" : ".55";
  }

  packageButtons.forEach(button => {
    button.addEventListener("click", () => {
      selected = {
        name: button.dataset.package,
        price: Number(button.dataset.price)
      };
      packageButtons.forEach(item => {
        item.classList.toggle("is-selected", item === button);
        item.innerHTML = item === button
          ? '<i class="ti ti-check"></i> Paquete seleccionado'
          : `<i class="ti ti-check"></i> Elegir ${item.dataset.package}`;
      });
      updateQuote();
      document.getElementById("adicionales").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  extras.forEach(item => item.addEventListener("change", updateQuote));

  whatsappButton.addEventListener("click", () => {
    if (!selected) {
      document.getElementById("paquetes").scrollIntoView({ behavior: "smooth" });
      return;
    }
    const chosen = chosenExtras();
    const extrasTotal = chosen.reduce((sum, item) => sum + item.price, 0);
    const total = selected.price + extrasTotal;
    const extrasText = chosen.length
      ? chosen.map(item => `• ${item.name}: ${money(item.price)}`).join("\n")
      : "• Sin adicionales";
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
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });

  updateQuote();
})();
