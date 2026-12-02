/* ===== 1) CONFIGURACIÓN: cambia aquí tu nombre y el año ===== */
const CONFIG = {
  anio: 2026,         // El día N se abre el N de diciembre de este año
  firma: "la mujer que te ama", // Aparece al final de cada mensaje: "Con amor, ..."
};

/* ===== 2) TUS MENSAJES: edita solo titulo y texto ===== */
const CONTENIDO_DIAS = [
  { dia: 1, titulo: "El primer día", texto: "Siete diciembres después, todavía me tiemblan las manos cuando te veo llegar. Este calendario es mi forma de decirte que, de todos los lugares del mundo, el mío siempre será a tu lado." },
  { dia: 2, titulo: "Tu sonrisa", texto: "Ninguna luz de Navidad brilla como tus ojos cuando te ríes. Tu sonrisa es mi adorno favorito, hoy y en todas las Navidades que nos faltan." },
  { dia: 3, titulo: "Un abrazo", texto: "Hoy me debes uno de esos abrazos que detienen el tiempo; los que me sostienen el alma y me recuerdan que, pase lo que pase, si estás tú todo está bien." },
  { dia: 4, titulo: "Nuestro lugar", texto: "Ese sofá donde nos quedamos dormidas entre películas y mantas es mi rincón favorito del universo. Siete años de risas y complicidad que guardo como mi mayor tesoro." },
  { dia: 5, titulo: "Cuando hablas", texto: "Me encanta cuando hablas de lo que te apasiona: se te ilumina la cara y el mundo entero se detiene para mirarte. Ahí me enamoro de ti otra vez." },
  { dia: 6, titulo: "Un detalle", texto: "Preparé algo especial para ti. Después de siete años, sigo buscando la forma de arrancarte una sonrisa y de enamorarte un poquito más." },
  { dia: 7, titulo: "Nuestros planes", texto: "Sueño con despertares juntas, con domingos sin plan y con esa casa nuestra que muy pronto vamos a lograr. Cada paso que damos nos acerca a nuestro para siempre." },
  { dia: 8, titulo: "Tu risa", texto: "Tu risa ilumina hasta mis días más grises. Es la chispa que me hace enamorarme de ti una y otra vez, como la primera." },
  { dia: 9, titulo: "Un recuerdo", texto: "¿Te acuerdas de nuestro primer beso? Yo lo repaso todo el tiempo. Siete años después, todavía me pongo nerviosa cuando te tengo cerca." },
  { dia: 10, titulo: "Mi lugar seguro", texto: "A tu lado, cualquier sitio se siente como hogar. Eres mi refugio, el abrazo que necesito y la paz que siempre busqué." },
  { dia: 11, titulo: "Te admiro", texto: "Eres la persona más fuerte y brillante que conozco. Me encanta verte crecer y cumplir tus metas, y saber que la mujer increíble que eres me eligió a mí." },
  { dia: 12, titulo: "Una sorpresa", texto: "Hoy tengo una sorpresa para ti. No es tan grande como todo lo que me has dado en estos siete años, pero lleva dentro todo mi corazón." },
  { dia: 13, titulo: "Miradas", texto: "Podría pasar horas mirándote y no me cansaría. Me encanta descubrirte en los gestos pequeños, en lo que callas y en esas miradas que solo nosotras entendemos." },
  { dia: 14, titulo: "Cómplices", texto: "Gracias por ser mi compañera en cada locura. Siete años y sigo eligiéndote para el próximo desastre." },
  { dia: 15, titulo: "Vulnerabilidad", texto: "Soy completamente vulnerable ante ti. No te necesito para ser feliz, pero aun así te elijo cada día para compartir mi vida." },
  { dia: 16, titulo: "Tus abrazos", texto: "No hay mejor terapia para un día malo que tus abrazos. Esos en los que me pierdo y en los que sé que no hay nada que no podamos superar juntas." },
  { dia: 17, titulo: "Paciencia", texto: "Gracias por quererme en mis días raros y por entender mis silencios. Gracias por enseñarme que amar es elegir quedarse." },
  { dia: 18, titulo: "El futuro", texto: "Me emociona pensar en todo lo que nos queda por vivir. Ir de tu mano hace que todo valga la pena." },
  { dia: 19, titulo: "La excepción", texto: "Usted es la excepción a todo lo que creí saber del amor. Siete años y sigo perdidamente enamorada de usted." },
  { dia: 20, titulo: "Chocolate caliente", texto: "Prometo prepararte el mejor chocolate caliente de este invierno. Quiero consentirte y recordarte lo mucho que te amo." },
  { dia: 21, titulo: "Mi paz", texto: "Contigo encontré la calma que no sabía que buscaba. Siete años después, sigues siendo mi persona favorita en el mundo entero." },
  { dia: 22, titulo: "Pequeñas cosas", texto: "Amo los pequeños momentos que construimos día a día. Siete años de pequeñas cosas que ya son mi vida entera." },
  { dia: 23, titulo: "Casi Navidad", texto: "Solo un día más para navidad y aunque no podamos estar uentas siempre seras el mejor regalo que me dio la vida con tu compñia." },
  { dia: 24, titulo: "Feliz Nochebuena", texto: "Mi mayor regalo eres tú. Gracias por estos siete años de risas, de amor y de elegirnos a pesar de todo. Feliz Nochebuena, mi amor, te amo y siepre te amare." },
];

/* ===== 3) LÓGICA Y ANIMACIONES: no necesitas tocar nada de aquí hacia abajo ===== */
const $ = (id) => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a);
const grid = $("calendar-grid"), modal = $("modal"), toast = $("toast");
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const modoPrueba = new URLSearchParams(location.search).has("test"); // ?test = ver todo desbloqueado, sin guardar nada
/* Modo ligero: celulares y equipos modestos usan menos capas y tiempos más cortos para que todo vaya fluido */
const lite = matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
document.documentElement.classList.toggle("lite", lite);
if (new URLSearchParams(location.search).has("reset")) { try { for (let d = 1; d <= 24; d++) localStorage.removeItem("adviento_" + d); } catch {} } // ?reset = borra lo abierto en ESTE dispositivo

// En modo prueba (?test) no se guarda nada, así tus pruebas nunca gastan nada
const guardado = (d) => { if (modoPrueba) return false; try { return localStorage.getItem("adviento_" + d) === "1"; } catch { return false; } };
const guardar = (d) => { if (modoPrueba) return; try { localStorage.setItem("adviento_" + d, "1"); } catch {} };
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
  `<rect x="10" y="28" width="80" height="50" rx="4"/><path d="M10 32l40 28 40-28"/><circle cx="50" cy="60" r="9" fill="#7A2E3F" stroke="none"/>`,
  [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="50" cy="30" rx="11" ry="21" transform="rotate(${a} 50 50)" fill="currentColor" fill-opacity=".25"/>`).join("") + `<circle cx="50" cy="50" r="6" fill="currentColor" stroke="none"/>`,
  `<g fill="currentColor" stroke="none"><path class="tw" transform="translate(50 48) scale(3.2)" d="M0-10Q0 0 10 0Q0 0 0 10Q0 0-10 0Q0 0 0-10Z"/><path class="tw" transform="translate(22 22) scale(1.4)" d="M0-10Q0 0 10 0Q0 0 0 10Q0 0-10 0Q0 0 0-10Z"/><path class="tw" transform="translate(78 76) scale(1.8)" d="M0-10Q0 0 10 0Q0 0 0 10Q0 0-10 0Q0 0 0-10Z"/></g>`,
  `<path d="M50 54C28 22 8 44 28 58 40 66 50 54 50 54ZM50 54C72 22 92 44 72 58 60 66 50 54 50 54Z" fill="currentColor" fill-opacity=".22"/><path d="M50 54L36 92M50 54L64 92"/><circle cx="50" cy="54" r="5" fill="currentColor" stroke="none"/>`,
  `<path d="M50 88C10 58 6 30 27 18 40 11 50 20 50 30 50 20 60 11 73 18 94 30 90 58 50 88Z" fill="currentColor" fill-opacity=".18"/>`,
];

const espera = (n) => { const d = Math.ceil((new Date(CONFIG.anio, 11, n) - new Date()) / 864e5); return d <= 1 ? "mañana" : `en ${d} días`; };

CONTENIDO_DIAS.forEach((c, i) => {
  const libre = desbloqueado(c.dia), t = c.dia === 24 ? 4 : i % 5, abierta = libre && guardado(c.dia);
  const b = document.createElement("button");
  b.type = "button";
  b.className = `card t${t}` + (libre ? "" : " locked") + (abierta ? " opened" : "") + (libre && c.dia === diasAbiertos && !abierta ? " today" : "");
  b.dataset.dia = c.dia;
  b.style.setProperty("--d", (i % 6) * 0.09 + "s");
  b.setAttribute("aria-label", libre ? `Día ${c.dia}: ${abierta ? c.titulo + ", ya abierta" : "abrir cajita"}` : `Día ${c.dia}: bloqueado, aún no es el día`);
  b.innerHTML = `
    <span class="tilt">
      <span class="slab" style="--k:3"></span><span class="slab" style="--k:2"></span><span class="slab" style="--k:1"></span>
      <span class="shadow"></span>
      <span class="flip">
        <span class="face front">
          <span class="num">${c.dia}</span>
          ${libre ? `<svg class="motif" viewBox="0 0 100 100" aria-hidden="true">${MOTIVOS[t]}</svg><span class="sp s1" aria-hidden="true">✦</span><span class="sp s2" aria-hidden="true">✦</span><span class="sp s3" aria-hidden="true">✦</span>`
                  : `<span class="lock" aria-hidden="true">🔒</span>`}
          <span class="mes">${libre ? "diciembre" : espera(c.dia)}</span>
          <span class="foil"></span><span class="glare"></span>
        </span>
        <span class="face back"><span class="heart">♥</span><span class="t">${c.titulo}</span><span class="d">Día ${c.dia}</span></span>
      </span>
    </span>`;

  b.addEventListener("click", () => {
    if (!libre) { aviso("Aún no es el día 💌"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return; }
    abrir(c, b);
  });

  if (libre && !reducido) { // inclinación 3D, brillo y sombra que reaccionan a la luz
    const mover = (e) => {
      const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, s = b.style;
      s.setProperty("--rx", ((0.5 - y) * 22).toFixed(1) + "deg"); s.setProperty("--ry", ((x - 0.5) * 22).toFixed(1) + "deg");
      s.setProperty("--mx", x * 100 + "%"); s.setProperty("--my", y * 100 + "%");
      s.setProperty("--sx", 125 - x * 150 + "%");
      s.setProperty("--shx", ((0.5 - x) * 34).toFixed(0) + "px"); s.setProperty("--shy", (14 + (0.5 - y) * 22).toFixed(0) + "px");
    };
    const salir = () => { b.classList.remove("is-tilting"); ["--rx", "--ry", "--shx", "--shy"].forEach((k) => b.style.removeProperty(k)); };
    b.addEventListener("pointerenter", () => b.classList.add("is-tilting"));
    b.addEventListener("pointerdown", (e) => { b.classList.add("is-tilting"); mover(e); });
    b.addEventListener("pointermove", mover);
    ["pointerleave", "pointerup", "pointercancel"].forEach((ev) => b.addEventListener(ev, salir));
  }
  grid.appendChild(b);
});

/* Fila de corazones: se encienden con cada cajita abierta */
CONTENIDO_DIAS.forEach((c) => {
  const h = document.createElement("span"); h.textContent = "♥"; h.dataset.dia = c.dia;
  if (desbloqueado(c.dia) && guardado(c.dia)) h.className = "on";
  $("progress").appendChild(h);
});

/* Las tarjetas "se reparten" al aparecer en pantalla */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".card").forEach((c) => io.observe(c));

let tToast;
function aviso(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tToast); tToast = setTimeout(() => toast.classList.remove("show"), 2200); }

/* Apertura: la primera vez se abre el sobre; las siguientes, el mensaje aparece directo */
let ultimoFoco = null, pendiente = null;
function abrir(c, tarjeta) {
  ultimoFoco = tarjeta;
  const primera = !guardado(c.dia);
  modal.classList.toggle("quick", reducido); // el sobre se muestra SIEMPRE, también al volver a abrir un día
  modal.classList.toggle("final", c.dia === 24); // el día 24 tiene luz dorada y más corazones
  $("modal-day").textContent = `Día ${c.dia} de diciembre`;
  $("modal-title").textContent = c.titulo;
  $("modal-bignum").textContent = c.dia;
  const p = $("modal-text"), palabras = c.texto.split(" ");
  p.textContent = "";
  palabras.forEach((w, i) => {
    const s = document.createElement("span"); s.className = "w"; s.textContent = w; s.style.setProperty("--i", i); p.appendChild(s);
    if (i < palabras.length - 1) p.appendChild(document.createTextNode(" "));
  });
  $("modal-sign").textContent = `Con amor, ${CONFIG.firma}`;
  const paso = lite ? 0.04 : 0.07;
  modal.style.setProperty("--wd", paso + "s"); modal.style.setProperty("--ws", (palabras.length * paso).toFixed(2) + "s");
  const cont = $("rise"); cont.textContent = "";
  if (!reducido) {
    for (let i = 0, n = c.dia === 24 ? (lite ? 30 : 56) : (lite ? 12 : 22); i < n; i++) {
      const h = document.createElement("span"); h.className = "rise"; h.textContent = i % 4 ? "♥" : "✦";
      h.style.setProperty("--l", rnd(0, 100) + "%"); h.style.setProperty("--z", rnd(12, 34) + "px");
      h.style.setProperty("--c", i % 3 ? "#E6CFA0" : "#FBF6F1"); h.style.setProperty("--t", rnd(7, 13) + "s");
      h.style.setProperty("--dl", rnd(0.8, 8) + "s"); h.style.setProperty("--sw", rnd(-60, 60) + "px"); h.style.setProperty("--r", rnd(-40, 40) + "deg");
      cont.appendChild(h);
    }
  }
  modal.hidden = false; void modal.offsetWidth; modal.classList.add("open");
  $("close-modal").focus(); document.body.style.overflow = "hidden";
  if (primera) { guardar(c.dia); pendiente = { c, tarjeta }; }
}
function cerrar() {
  modal.classList.remove("open"); document.body.style.overflow = "";
  setTimeout(() => {
    modal.hidden = true; $("rise").textContent = "";
    if (pendiente) { // la tarjeta se voltea justo al volver al calendario
      const { c, tarjeta } = pendiente; pendiente = null;
      tarjeta.classList.remove("today"); tarjeta.classList.add("opened", "just");
      const corazon = $("progress").querySelector(`[data-dia="${c.dia}"]`); if (corazon) corazon.classList.add("on");
      tarjeta.setAttribute("aria-label", `Día ${c.dia}: ${c.titulo}, ya abierta`);
      setTimeout(() => tarjeta.classList.remove("just"), 1400);
    }
  }, reducido ? 50 : 650);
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
  const amb = $("ambient");
  const add = (cls, txt, css, b) => {
    const e = document.createElement("span"); e.className = cls; if (txt) e.textContent = txt; Object.assign(e.style, css);
    e.style.setProperty("--dx", rnd(-90, 90) + "px"); e.style.setProperty("--rot", rnd(240, 720) + "deg"); if (b !== undefined) e.style.setProperty("--b", b + "px");
    amb.appendChild(e);
  };
  for (let i = 0; i < (lite ? 5 : 12); i++) add("petal", "", { left: rnd(0, 100) + "%", animationDuration: rnd(14, 28) + "s", animationDelay: -rnd(0, 24) + "s", scale: rnd(0.7, 1.5) });
  for (let i = 0; i < (lite ? 3 : 9); i++) { const z = rnd(14, 46); add("fl", "♥", { left: rnd(0, 100) + "%", fontSize: z + "px", animationDuration: rnd(20, 38) + "s", animationDelay: -rnd(0, 30) + "s" }, z > 32 ? 3 : 0); }
  for (let i = 0; i < (lite ? 8 : 26); i++) add("dust", "", { left: rnd(0, 100) + "%", top: rnd(0, 100) + "%", animationDelay: -rnd(0, 4) + "s", animationDuration: rnd(2.5, 5) + "s" });
  addEventListener("pointermove", (e) => { // la luz y el parallax siguen al cursor (no al dedo)
    if (e.pointerType !== "mouse") return;
    const r = document.documentElement.style;
    r.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(2)); r.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(2));
  }, { passive: true });
}

/* Luz en el celular: inclinar el teléfono mueve el brillo y la perspectiva de las tarjetas
   (en iPhone se pide permiso al tocar "Abrir el calendario") */
if (!reducido && "DeviceOrientationEvent" in window) {
  let busy = false;
  const gyro = () => addEventListener("deviceorientation", (e) => {
    if (e.gamma == null || busy) return;
    busy = true; setTimeout(() => { busy = false; }, 50); // máx. ~20 actualizaciones por segundo: cuida batería y fluidez
    const gx = Math.max(-1, Math.min(1, e.gamma / 30)), gy = Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 30)), s = document.documentElement.style;
    s.setProperty("--grx", (-gy * 6).toFixed(1) + "deg"); s.setProperty("--gry", (gx * 6).toFixed(1) + "deg");
  }, { passive: true });
  if (typeof DeviceOrientationEvent.requestPermission === "function") {
    document.querySelector(".cta").addEventListener("click", () => DeviceOrientationEvent.requestPermission().then((r) => r === "granted" && gyro()).catch(() => {}), { once: true });
  } else if (matchMedia("(pointer: coarse)").matches) gyro();
}

/* Estela de destellos que sigue al cursor (solo con mouse) */
if (!reducido) {
  let ult = 0;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || e.timeStamp - ult < 45) return;
    ult = e.timeStamp;
    const t = document.createElement("span"); t.className = "trail"; t.textContent = Math.random() < 0.5 ? "✦" : "♥";
    t.style.left = e.clientX + "px"; t.style.top = e.clientY + "px"; t.style.fontSize = rnd(8, 16) + "px";
    t.style.setProperty("--tx", rnd(-20, 20) + "px"); t.style.setProperty("--ty", rnd(10, 40) + "px");
    document.body.appendChild(t); setTimeout(() => t.remove(), 900);
  }, { passive: true });
}

/* Las tarjetas que no se ven en pantalla pausan sus animaciones (ahorra batería y evita tirones) */
const vis = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("off", !e.isIntersecting)), { rootMargin: "100px" });
document.querySelectorAll(".card").forEach((c) => vis.observe(c));
