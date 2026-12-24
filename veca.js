// VECA: lo que usan todas las páginas
{
// Pon aquí tu WhatsApp con 52 y sin espacios, por ejemplo '526621234567'.
const WHATSAPP = '526644774512';
for (const a of document.querySelectorAll('[data-wa]')) {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.wa)}`;
  a.target = '_blank'; a.rel = 'noopener';
}

const cel = document.getElementById('cel');
// se guarda mientras se ve otro botón igual: el de la portada, el de cada servicio, el del cierre o el pie
const visibles = new Set(), ojo = new IntersectionObserver(es => {
  for (const e of es) visibles[e.isIntersecting ? 'add' : 'delete'](e.target);
  cel.classList.toggle('guardado', visibles.size > 0);
}, { rootMargin: '-60px 0px 0px' });
for (const e of document.querySelectorAll('.hero .btn-row .btn--primary, .arma .btn, .serv .btn[data-wa], .cierre .btn, .cierre .tel, .pie')) ojo.observe(e);

// precios: lo que la persona elige se vuelve su mensaje de WhatsApp
const arma = document.getElementById('arma');
if (arma) {
  const boton = arma.querySelector('.btn'), mensaje = arma.querySelector('q');
  const lista = new Intl.ListFormat('es', { type: 'conjunction' });
  const armar = () => {
    const tipo = arma.querySelector('[name=tipo]:checked');
    arma.dataset.tipo = tipo.value;
    const extras = [...arma.querySelectorAll(`.arma__tel[data-tipo=${tipo.value}] input:checked`)].map(e => e.value);
    const texto = `Hola, Carlos. ${tipo.dataset.pide}${extras.length ? `, con ${lista.format(extras)}` : ''}. ¿Cuánto costaría?`;
    mensaje.textContent = texto;
    boton.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  };
  arma.addEventListener('change', armar);
  arma.addEventListener('submit', e => e.preventDefault());
  armar();
}

// cada problema y cada paso arman su dibujo cuando llegan a la vista
const llega = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); llega.unobserve(e.target); }
}, { threshold: .45 });
for (const p of document.querySelectorAll('.dolor, .paso')) llega.observe(p);

const teclas = document.getElementById('keys');
if (teclas) teclas.innerHTML = [14, 14, 13, 12, 8].map(n => `<i>${'<u></u>'.repeat(n)}</i>`).join('');
}
