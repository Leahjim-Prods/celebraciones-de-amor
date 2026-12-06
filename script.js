const WHATSAPP_NUMBER = '51900844190';
let selectedPackage = null;
let selectedPrice = 0;
const money = value => `S/ ${Number(value).toLocaleString('es-PE')}`;
const checkboxes = [...document.querySelectorAll('.extra-item input')];
const packageName = document.getElementById('quote-package');
const basePrice = document.getElementById('base-price');
const extrasPrice = document.getElementById('extras-price');
const totalPrice = document.getElementById('total-price');
const selectedExtras = document.getElementById('selected-extras');
const eventType = document.getElementById('event-type');

function updateQuote(){
  const chosen = checkboxes.filter(item => item.checked);
  const extrasTotal = chosen.reduce((sum,item) => sum + Number(item.value),0);
  const total = selectedPrice + extrasTotal;
  basePrice.textContent = money(selectedPrice);
  extrasPrice.textContent = money(extrasTotal);
  totalPrice.textContent = money(total);
  selectedExtras.textContent = chosen.length ? chosen.map(item => `${item.dataset.extra} (${money(item.value)})`).join(' · ') : 'Aún no has seleccionado adicionales.';
}
function choosePackage(name, price){
  selectedPackage = name;
  selectedPrice = Number(price);
  packageName.textContent = name;
  updateQuote();
  document.getElementById('adicionales').scrollIntoView({behavior:'smooth',block:'start'});
}
document.querySelectorAll('[data-select]').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.package-card');
    choosePackage(button.dataset.select, card.dataset.price);
  });
});
checkboxes.forEach(item => item.addEventListener('change', updateQuote));
document.getElementById('quote-whatsapp').addEventListener('click', () => {
  if(!selectedPackage){
    alert('Primero selecciona uno de nuestros paquetes para preparar tu cotización.');
    document.getElementById('paquetes').scrollIntoView({behavior:'smooth'});
    return;
  }
  const chosen = checkboxes.filter(item => item.checked);
  const extrasTotal = chosen.reduce((sum,item) => sum + Number(item.value),0);
  const extrasText = chosen.length ? chosen.map(item => `- ${item.dataset.extra}: ${money(item.value)}`).join('\n') : 'Sin adicionales';
  const total = selectedPrice + extrasTotal;
  const celebration = eventType ? eventType.value : 'Celebración';
  const message = `Hola Leahjim Prods, quisiera cotizar para: ${celebration}.\n\nPaquete: ${selectedPackage} (${money(selectedPrice)})\nAdicionales:\n${extrasText}\n\nTotal estimado: ${money(total)}\n\nQuisiera consultar disponibilidad y movilidad. ¡Gracias!`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank','noopener');
});
updateQuote();
