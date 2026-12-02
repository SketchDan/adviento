/* ===== 1) CONFIGURACIÓN: cambia aquí tu nombre y el año ===== */
const CONFIG = {
  anio: 2026,         // El día N se abre el N de diciembre de este año
  firma: "SketchDan", // Aparece en el footer: "Hecho con amor por ..."
};

/* ===== 2) TUS MENSAJES: edita solo titulo y texto ===== */
const CONTENIDO_DIAS = [
  { dia: 1, titulo: "El primer día", texto: "Siete diciembres después, sigo sintiendo mariposas en el estómago cuando te veo. Empezar este calendario es mi forma de recordarte que, de todos los lugares del mundo, mi lugar favorito siempre será a tu lado." },
  { dia: 2, titulo: "Tu sonrisa", texto: "No hay luces navideñas que brillen más que tus ojos cuando te ríes. Verte sonreír es, sin duda, mi adorno favorito en esta y en todas las Navidades." },
  { dia: 3, titulo: "Un abrazo", texto: "Hoy me debes un abrazo de esos que parecen detener el tiempo. De los que me abrazan el alma y me hacen sentir que, sin importar nada más, todo está bien porque estás tú." },
  { dia: 4, titulo: "Nuestro lugar", texto: "Ese sofá donde nos quedamos dormidas viendo películas es mi rincón favorito del universo. Siete años de risas, mantas y complicidad que guardo como mi mayor tesoro." },
  { dia: 5, titulo: "Tu voz", texto: "Me encanta escucharte hablar de lo que te apasiona. Tu voz es mi melodía favorita, la que me calma y me emociona a partes iguales." },
  { dia: 6, titulo: "Un detalle", texto: "Preparé algo especial para ti hoy. Porque después de siete años, sigo buscando la forma de robarte una sonrisa y recordarte lo mucho que me enamoras." },
  { dia: 7, titulo: "Nuestros planes", texto: "Sueño con despertar contigo, con los domingos sin plan y con esa casa nuestra que muy pronto vamos a lograr. Cada paso que damos nos acerca a nuestro para siempre." },
  { dia: 8, titulo: "Tu risa", texto: "Tu risa es mi sonido favorito en el mundo entero. Es esa chispa que ilumina hasta mis días más grises y la razón por la que me enamoro de ti una y otra vez." },
  { dia: 9, titulo: "Un recuerdo", texto: "¿Te acuerdas de nuestro primer beso? Yo lo pienso todo el tiempo. Siete años después, todavía me pongo nerviosa cuando te tengo cerca." },
  { dia: 10, titulo: "Mi lugar seguro", texto: "A tu lado, cualquier lugar se siente como mi hogar. Eres mi refugio secreto, el abrazo que necesito y la paz que siempre busqué." },
  { dia: 11, titulo: "Te admiro", texto: "Eres la persona más fuerte y brillante que conozco. Me encanta verte crecer, cumplir tus metas y saber que la mujer increíble que eres me eligió a mí." },
  { dia: 12, titulo: "Una sorpresa", texto: "Hoy tengo una sorpresa para ti. No es tan grande como todo lo que me has dado en estos siete años, pero lleva todo mi corazón dentro." },
  { dia: 13, titulo: "Miradas", texto: "Podría pasar horas mirándote y no me cansaría. Me encanta descubrirte en los gestos pequeños, en las cosas que no dices y en esas miradas que solo nosotras entendemos." },
  { dia: 14, titulo: "Cómplices", texto: "Gracias por ser mi compañera en cada locura. Siete años y sigo eligiéndote para el próximo desastre." },
  { dia: 15, titulo: "Vulnerabilidad", texto: "Soy muy vulnerable ante tu ser. No te necesito para ser feliz, pero aun así te elijo cada día para compartir mi vida contigo." },
  { dia: 16, titulo: "Tus abrazos", texto: "No hay mejor terapia para un día malo que tus abrazos. Esos en los que me pierdo y en los que sé que no hay nada que no podamos superar juntas." },
  { dia: 17, titulo: "Paciencia", texto: "Gracias por quererme en mis días raros y por entender mis silencios. Gracias por enseñarme que amar es elegir quedarse." },
  { dia: 18, titulo: "El futuro", texto: "Me emociona pensar en todo lo que nos queda por vivir. Ir de tu mano hace que todo valga la pena." },
  { dia: 19, titulo: "La excepción", texto: "Usted es la excepción a todo lo que creí saber del amor. Siete años y sigo perdidamente enamorada de usted." },
  { dia: 20, titulo: "Chocolate caliente", texto: "Prometo prepararte el mejor chocolate caliente de este invierno. Quiero consentirte y recordarte lo mucho que te amo." },
  { dia: 21, titulo: "Mi paz", texto: "Contigo encontré la calma que no sabía que buscaba. Siete años después, sigues siendo mi persona favorita en el mundo entero." },
  { dia: 22, titulo: "Pequeñas cosas", texto: "Amo los pequeños momentos que construimos día a día. Siete años de pequeñas cosas que ya son mi vida entera." },
  { dia: 23, titulo: "Casi Navidad", texto: "Solo un día más para verte abrir el regalo grande. Pero el mejor regalo de estos siete años eres tú." },
  { dia: 24, titulo: "Feliz Nochebuena", texto: "Mi mayor regalo eres tú. Gracias por estos siete años de risas, de amor y de elegirnos a pesar de todo. Feliz Nochebuena, mi amor." },
];

/* ===== 3) LÓGICA Y ANIMACIONES: no necesitas tocar nada de aquí hacia abajo ===== */
const $ = (id) => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a);
const grid = $("calendar-grid"), modal = $("modal"), toast = $("toast");
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const modoPrueba = new URLSearchParams(location.search).has("test"); // añade ?test al link para ver todo desbloqueado
$("firma").textContent = CONFIG.firma;

const guardado = (d) => { try { return localStorage.getItem("adviento_" + d) === "1"; } catch { return false; } };
const guardar = (d) => { try { localStorage.setItem("adviento_" + d, "1"); } catch {} };
const desbloqueado = (n) => modoPrueba || new Date() >= new Date(CONFIG.anio, 11, n);
const diasAbiertos = CONTENIDO_DIAS.filter((c) => desbloqueado(c.dia)).length;

(function estado() {
  const el = $("status");
  if (diasAbiertos === 0) {
    const falta = Math.ceil((new Date(CONFIG.anio, 11, 1) - new Date()) / 864e5);
    el.textContent = `Faltan ${falta} ${falta === 1 ? "día" : "días"} para la primera cajita`;
  } else if (diasAbiertos >= 24) el.textContent = "Todas las cajitas están abiertas";
  else el.textContent = `Hoy puedes abrir hasta el día ${diasAbiertos}`;
})();

/* Título del hero: aparece letra por letra */
(function titulo() {
  const h1 = document.querySelector(".hero h1"), txt = h1.textContent.trim();
  h1.setAttribute("aria-label", txt); h1.textContent = "";
  let n = 0;
  txt.split(" ").forEach((w, i, arr) => {
    const ws = document.createElement("span"); ws.className = "wd"; ws.setAttribute("aria-hidden", "true");
    [...w].forEach((ch) => { const c = document.createElement("span"); c.className = "ch"; c.textContent = ch; c.style.setProperty("--i", n++); ws.appendChild(c); });
    h1.appendChild(ws);
    if (i < arr.length - 1) h1.appendChild(document.createTextNode(" "));
  });
})();

/* Cinco estilos de tarjeta: cada uno con su propio motivo y paleta */
const MOTIVOS = [
  `<rect x="10" y="28" width="80" height="50" rx="4"/><path d="M10 32l40 28 40-28"/><circle cx="50" cy="60" r="9" fill="#7A2E3F" stroke="none"/>`, // sobre con sello
  [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="50" cy="30" rx="11" ry="21" transform="rotate(${a} 50 50)" fill="currentColor" fill-opacity=".22"/>`).join("") + `<circle cx="50" cy="50" r="6" fill="currentColor" stroke="none"/>`, // flor
  `<g fill="currentColor" stroke="none"><path class="tw" transform="translate(50 48) scale(3.2)" d="M0-10Q0 0 10 0Q0 0 0 10Q0 0-10 0Q0 0 0-10Z"/><path class="tw" transform="translate(22 22) scale(1.4)" d="M0-10Q0 0 10 0Q0 0 0 10Q0 0-10 0Q0 0 0-10Z"/><path class="tw" transform="translate(78 76) scale(1.8)" d="M0-10Q0 0 10 0Q0 0 0 10Q0 0-10 0Q0 0 0-10Z"/></g>`, // estrellas
  `<path d="M50 54C28 22 8 44 28 58 40 66 50 54 50 54ZM50 54C72 22 92 44 72 58 60 66 50 54 50 54Z" fill="currentColor" fill-opacity=".2"/><path d="M50 54L36 92M50 54L64 92"/><circle cx="50" cy="54" r="5" fill="currentColor" stroke="none"/>`, // moño de regalo
  `<path d="M50 88C10 58 6 30 27 18 40 11 50 20 50 30 50 20 60 11 73 18 94 30 90 58 50 88Z" fill="currentColor" fill-opacity=".16"/>`, // corazón
];

CONTENIDO_DIAS.forEach((c, i) => {
  const libre = desbloqueado(c.dia), t = c.dia === 24 ? 4 : i % 5;
  const b = document.createElement("button");
  b.type = "button";
  b.className = `card t${t}` + (libre ? "" : " locked") + (libre && guardado(c.dia) ? " opened" : "") +
                (libre && c.dia === diasAbiertos && !guardado(c.dia) ? " today" : "");
  b.dataset.dia = c.dia;
  b.style.setProperty("--d", (i % 6) * 0.09 + "s");
  const abierta = libre && guardado(c.dia);
  b.setAttribute("aria-label", libre ? `Día ${c.dia}: ${abierta ? c.titulo + ", ya abierta" : "abrir cajita"}` : `Día ${c.dia}: bloqueado, aún no es el día`);
  b.innerHTML = `
    <span class="tilt"><span class="shadow"></span><span class="flip">
      <span class="face front">
        <span class="num">${c.dia}</span>
        ${libre ? `<svg class="motif" viewBox="0 0 100 100" aria-hidden="true">${MOTIVOS[t]}</svg>` : `<span class="lock" aria-hidden="true">🔒</span>`}
        <span class="mes">diciembre</span><span class="glare"></span>
      </span>
      <span class="face back"><span class="heart">♥</span><span class="t">${c.titulo}</span><span class="d">Día ${c.dia}</span></span>
    </span></span>`;

  b.addEventListener("click", () => {
    if (!libre) { aviso("Aún no es el día 💌"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return; }
    abrir(c, b);
  });

  if (libre && !reducido) { // inclinación 3D + brillo que sigue al cursor o al dedo
    const mover = (e) => {
      const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      b.style.setProperty("--rx", ((0.5 - y) * 20).toFixed(1) + "deg"); b.style.setProperty("--ry", ((x - 0.5) * 20).toFixed(1) + "deg");
      b.style.setProperty("--mx", x * 100 + "%"); b.style.setProperty("--my", y * 100 + "%");
    };
    const salir = () => { b.classList.remove("is-tilting"); b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg"); };
    b.addEventListener("pointerenter", () => b.classList.add("is-tilting"));
    b.addEventListener("pointerdown", (e) => { b.classList.add("is-tilting"); mover(e); });
    b.addEventListener("pointermove", mover);
    ["pointerleave", "pointerup", "pointercancel"].forEach((ev) => b.addEventListener(ev, salir));
  }
  grid.appendChild(b);
});

/* Las tarjetas "se reparten" al aparecer en pantalla */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".card").forEach((c) => io.observe(c));

let tToast;
function aviso(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tToast); tToast = setTimeout(() => toast.classList.remove("show"), 2200); }

/* Apertura: el modal se expande como un círculo desde la tarjeta */
let ultimoFoco = null;
function abrir(c, tarjeta) {
  ultimoFoco = tarjeta;
  const r = tarjeta.getBoundingClientRect();
  modal.style.setProperty("--cx", r.left + r.width / 2 + "px"); modal.style.setProperty("--cy", r.top + r.height / 2 + "px");
  $("modal-day").textContent = `Día ${c.dia} de diciembre`;
  $("modal-title").textContent = c.titulo;
  $("modal-bignum").textContent = c.dia;
  const p = $("modal-text"); p.textContent = "";
  c.texto.split(" ").forEach((w, i, a) => {
    const s = document.createElement("span"); s.className = "w"; s.textContent = w; s.style.setProperty("--i", i); p.appendChild(s);
    if (i < a.length - 1) p.appendChild(document.createTextNode(" "));
  });
  if (!reducido) { // corazones y destellos que suben
    const cont = $("rise"); cont.textContent = "";
    for (let i = 0; i < 22; i++) {
      const h = document.createElement("span"); h.className = "rise"; h.textContent = i % 4 ? "♥" : "✦";
      h.style.setProperty("--l", rnd(0, 100) + "%"); h.style.setProperty("--z", rnd(12, 34) + "px");
      h.style.setProperty("--c", i % 3 ? "#E6CFA0" : "#FBF6F1"); h.style.setProperty("--t", rnd(7, 13) + "s");
      h.style.setProperty("--dl", rnd(0.8, 8) + "s"); h.style.setProperty("--sw", rnd(-60, 60) + "px"); h.style.setProperty("--r", rnd(-40, 40) + "deg");
      cont.appendChild(h);
    }
  }
  modal.hidden = false; void modal.offsetWidth; modal.classList.add("open");
  $("close-modal").focus(); document.body.style.overflow = "hidden";
  if (!guardado(c.dia)) {
    guardar(c.dia);
    setTimeout(() => { tarjeta.classList.add("opened"); tarjeta.setAttribute("aria-label", `Día ${c.dia}: ${c.titulo}, ya abierta`); }, 900);
  }
}
function cerrar() {
  modal.classList.remove("open"); document.body.style.overflow = "";
  setTimeout(() => { modal.hidden = true; $("rise").textContent = ""; }, reducido ? 50 : 950);
  if (ultimoFoco) ultimoFoco.focus({ preventScroll: true });
}
$("close-modal").addEventListener("click", cerrar);
document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") cerrar();
  if (e.key === "Tab") { e.preventDefault(); $("close-modal").focus(); } // el foco se queda dentro del modal
});

/* Fondo vivo: pétalos, corazones con desenfoque (profundidad) y polvo dorado */
if (!reducido) {
  const amb = $("ambient"), add = (tag, cls, txt, css) => { const e = document.createElement(tag); e.className = cls; if (txt) e.textContent = txt; Object.assign(e.style, css); e.style.setProperty("--dx", rnd(-90, 90) + "px"); e.style.setProperty("--rot", rnd(240, 720) + "deg"); amb.appendChild(e); };
  for (let i = 0; i < 12; i++) add("span", "petal", "", { left: rnd(0, 100) + "%", animationDuration: rnd(14, 28) + "s", animationDelay: -rnd(0, 24) + "s", scale: rnd(0.7, 1.5) });
  for (let i = 0; i < 9; i++) { const z = rnd(14, 46); add("span", "fl", "♥", { left: rnd(0, 100) + "%", fontSize: z + "px", animationDuration: rnd(20, 38) + "s", animationDelay: -rnd(0, 30) + "s" }); amb.lastChild.style.setProperty("--b", (z > 32 ? 3 : 0) + "px"); }
  for (let i = 0; i < 26; i++) add("span", "dust", "", { left: rnd(0, 100) + "%", top: rnd(0, 100) + "%", animationDelay: -rnd(0, 4) + "s", animationDuration: rnd(2.5, 5) + "s" });
  addEventListener("pointermove", (e) => { // parallax suave con el cursor
    document.documentElement.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(2));
    document.documentElement.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(2));
  }, { passive: true });
}
