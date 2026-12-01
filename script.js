/* ==========================================================
   1) CONFIGURACIÓN GENERAL: cambia solo esto
   ========================================================== */
const CONFIG = {
  anio: 2026,            
  firma: "TU NOMBRE",    
};


const calendario = [
  { dia: 1,  tipo: "texto", titulo: "El primer día",      texto: "Siete diciembres después, sigo sintiendo mariposas en el estómago cuando te veo. Empezar este calendario es mi forma de recordarte que, de todos los lugares del mundo, mi lugar favorito siempre será a tu lado.", media: "" },
  { dia: 2,  tipo: "texto", titulo: "Tu sonrisa",         texto: "No hay luces navideñas que brillen más que tus ojos cuando te ríes. Verte sonreír es, sin duda, mi adorno favorito en esta y en todas las Navidades.", media: "" },
  { dia: 3,  tipo: "texto", titulo: "Un abrazo",          texto: "Hoy me debes un abrazo de esos que parecen detener el tiempo. De los que me abrazan el alma y me hacen sentir que, sin importar nada más, todo está bien porque estás tú.", media: "" },
  { dia: 4,  tipo: "texto", titulo: "Nuestro lugar",      texto: "Ese sofá donde nos quedamos dormidas viendo películas es mi rincón favorito del universo. Siete años de risas, mantas y complicidad que guardo como mi mayor tesoro.", media: "" },
  { dia: 5,  tipo: "audio", titulo: "Tu voz",             texto: "Me encanta escucharte hablar de lo que te apasiona. Tu voz es mi melodía favorita, la que me calma y me emociona a partes iguales. Dale play, es para ti.", media: "./assets/audio-ejemplo.wav" },
  { dia: 6,  tipo: "foto",  titulo: "Un detalle",         texto: "Preparé algo especial para ti hoy. Porque después de siete años, sigo buscando la forma de robarte una sonrisa y recordarte lo mucho que me enamoras.", media: "./assets/foto-ejemplo.svg" },
  { dia: 7,  tipo: "texto", titulo: "Nuestros planes",    texto: "Sueño con despertar contigo, con los domingos sin plan y con esa casa nuestra que muy pronto vamos a lograr. Cada paso que damos, aunque sea en escuelas diferentes, nos acerca a nuestro para siempre.", media: "" },
  { dia: 8,  tipo: "texto", titulo: "Tu risa",            texto: "Tu risa es mi sonido favorito en el mundo entero. Es esa chispa que ilumina hasta mis días más grises y la razón por la que me enamoro de ti una y otra vez.", media: "" },
  { dia: 9,  tipo: "texto", titulo: "Un recuerdo",        texto: "¿Te acuerdas de nuestro primer beso? Yo lo pienso todo el tiempo. Siete años después, todavía me pongo nerviosa cuando te tengo cerca, porque me sigues gustando como la primera vez.", media: "" },
  { dia: 10, tipo: "texto", titulo: "Mi lugar seguro",    texto: "A tu lado, cualquier lugar se siente como mi hogar. Eres mi refugio secreto, el abrazo que necesito y la paz que siempre busqué. Contigo, todo tiene sentido.", media: "" },
  { dia: 11, tipo: "texto", titulo: "Te admiro",          texto: "Eres la persona más fuerte y brillante que conozco. Me encanta verte crecer, cumplir tus metas y saber que la mujer increíble que eres me eligió a mí para caminar a su lado.", media: "" },
  { dia: 12, tipo: "foto",  titulo: "Una sorpresa",       texto: "Hoy tengo una sorpresa para ti. No es tan grande como todo lo que me has dado en estos siete años, pero lleva todo mi corazón dentro. Eres mi secreto más evidente.", media: "./assets/foto-ejemplo.svg" },
  { dia: 13, tipo: "texto", titulo: "Miradas",            texto: "Podría pasar horas mirándote y no me cansaría. Me encanta descubrirte en los gestos pequeños, en las cosas que no dices y en esas miradas que solo nosotras entendemos.", media: "" },
  { dia: 14, tipo: "texto", titulo: "Cómplices",          texto: "Gracias por ser mi compañera en cada locura. Hemos pasado por tantas cosas juntas que ya no sé dónde terminas tú y dónde empiezo yo. Siete años y sigo eligiéndote para el próximo desastre.", media: "" },
  { dia: 15, tipo: "texto", titulo: "Vulnerabilidad",     texto: "Soy muy vulnerable ante tu ser. No te necesito para ser feliz, pero aun así te elijo cada día para compartir mi vida contigo. Y ese es el regalo más grande que me puedo dar.", media: "" },
  { dia: 16, tipo: "texto", titulo: "Tus abrazos",        texto: "No hay mejor terapia para un día malo que tus abrazos. Esos en los que me pierdo, en los que todo se siente seguro y en los que sé que no hay nada que no podamos superar juntas.", media: "" },
  { dia: 17, tipo: "texto", titulo: "Paciencia",          texto: "Gracias por quererme en mis días raros y por entender mis silencios. Gracias por esperarme y por enseñarme que amar es elegir quedarse, incluso cuando no es fácil.", media: "" },
  { dia: 18, tipo: "texto", titulo: "El futuro",          texto: "Me emociona muchísimo pensar en todo lo que nos queda por vivir. Tú casi terminas tus trámites, yo empiezo los míos, y aunque el camino a nuestra casa apenas comienza, ir de tu mano hace que todo valga la pena.", media: "" },
  { dia: 19, tipo: "texto", titulo: "La excepción",       texto: "Usted... Es la excepción a todo lo que creí saber del amor. Es la persona que me enseñó que elegirse cada día vale más que cualquier otra cosa. Siete años y sigo perdidamente enamorada de usted.", media: "" },
  { dia: 20, tipo: "texto", titulo: "Chocolate caliente", texto: "Prometo prepararte el mejor chocolate caliente de este invierno. Quiero consentirte, abrazarte y recordarte lo mucho que te amo, hoy y en todos los inviernos que nos quedan por vivir.", media: "" },
  { dia: 21, tipo: "texto", titulo: "Mi paz",             texto: "Contigo encontré la calma que no sabía que buscaba. Siete años después, sigues siendo mi refugio, mi lugar tranquilo y mi persona favorita en el mundo entero.", media: "" },
  { dia: 22, tipo: "texto", titulo: "Pequeñas cosas",     texto: "Amo los pequeños momentos que construimos día a día: los cafés a medias, las series repetidas, los ratos en tu cuarto y las conversaciones sin sentido. Siete años de pequeñas cosas que ya son mi vida entera.", media: "" },
  { dia: 23, tipo: "texto", titulo: "Casi Navidad",       texto: "Solo un día más para verte abrir el regalo grande. Pero, sinceramente, el mejor regalo de estos siete años eres tú y todo lo bonito que hemos construido juntas. Me siento la persona más afortunada.", media: "" },
  { dia: 24, tipo: "texto", titulo: "Feliz Nochebuena",   texto: "Mi mayor regalo eres tú. Gracias por estos siete años de risas, de amor y de elegirnos a pesar de todo. No nos necesitamos para ser felices, pero qué bonito es caminar juntas hacia esa casa que pronto será nuestro hogar. Feliz Nochebuena, mi amor.", media: "" }
];

/* ==========================================================
   3) LÓGICA: no necesitas tocar nada de aquí hacia abajo
   ========================================================== */
const $ = (id) => document.getElementById(id);
const grid = $("calendar-grid"), modal = $("modal"), toast = $("toast");
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const modoPrueba = new URLSearchParams(location.search).has("test"); // añade ?test al link para ver todo desbloqueado
$("firma").textContent = CONFIG.firma;

// Persistencia (localStorage puede fallar en modo privado, por eso try/catch)
const guardado = (d) => { try { return localStorage.getItem("adviento_" + d) === "1"; } catch { return false; } };
const guardar = (d) => { try { localStorage.setItem("adviento_" + d, "1"); } catch {} };

// El día N se abre desde el N de diciembre a las 00:00 (hora del dispositivo)
const desbloqueado = (n) => modoPrueba || new Date() >= new Date(CONFIG.anio, 11, n);
const diasAbiertos = CONTENIDO_DIAS.filter((c) => desbloqueado(c.dia)).length;

// Estado superior
(function estado() {
  const el = $("status");
  if (diasAbiertos === 0) {
    const falta = Math.ceil((new Date(CONFIG.anio, 11, 1) - new Date()) / 864e5);
    el.textContent = `Faltan ${falta} ${falta === 1 ? "día" : "días"} para la primera cajita`;
  } else if (diasAbiertos >= 24) el.textContent = "Todas las cajitas están abiertas";
  else el.textContent = `Hoy puedes abrir hasta el día ${diasAbiertos}`;
})();

// Construcción de tarjetas
CONTENIDO_DIAS.forEach((c) => {
  const libre = desbloqueado(c.dia);
  const b = document.createElement("button");
  b.type = "button";
  b.className = "card" + (libre ? "" : " locked") + (guardado(c.dia) && libre ? " opened" : "") +
                (libre && c.dia === diasAbiertos && diasAbiertos < 25 && !guardado(c.dia) ? " today" : "");
  b.dataset.dia = c.dia;
  b.setAttribute("aria-label", libre
    ? `Día ${c.dia}: ${guardado(c.dia) ? c.titulo + ", ya abierta" : "abrir cajita"}`
    : `Día ${c.dia}: bloqueado, aún no es el día`);
  b.innerHTML = `
    <span class="tilt">
      <span class="shadow"></span>
      <span class="flip">
        <span class="face front">
          <span class="num">${c.dia}</span>
          <span class="mes">diciembre</span>
          <span class="ribbon"></span>
          <span class="seal">${libre ? "♥" : "🔒"}</span>
          <span class="glare"></span>
        </span>
        <span class="face back">
          <span class="heart">♥</span>
          <span class="t">${c.titulo}</span>
          <span class="d">Día ${c.dia}</span>
        </span>
      </span>
    </span>`;

  b.addEventListener("click", () => {
    if (!libre) {
      aviso("Aún no es el día 💌");
      b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      return;
    }
    abrir(c, b);
  });

  // Inclinación 3D + brillo siguiendo el cursor o el dedo
  if (libre && !reducido) {
    const mover = (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      b.style.setProperty("--rx", ((0.5 - y) * 18).toFixed(1) + "deg");
      b.style.setProperty("--ry", ((x - 0.5) * 18).toFixed(1) + "deg");
      b.style.setProperty("--mx", (x * 100) + "%");
      b.style.setProperty("--my", (y * 100) + "%");
    };
    const salir = () => {
      b.classList.remove("is-tilting");
      b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg");
    };
    b.addEventListener("pointerenter", () => b.classList.add("is-tilting"));
    b.addEventListener("pointerdown", (e) => { b.classList.add("is-tilting"); mover(e); });
    b.addEventListener("pointermove", mover);
    ["pointerleave", "pointerup", "pointercancel"].forEach((ev) => b.addEventListener(ev, salir));
  }
  grid.appendChild(b);
});

// Aviso breve
let tToast;
function aviso(msg) {
  toast.textContent = msg; toast.classList.add("show");
  clearTimeout(tToast); tToast = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Modal
let ultimoFoco = null;
function abrir(c, tarjeta) {
  ultimoFoco = tarjeta;
  $("modal-day").textContent = `Día ${c.dia} de diciembre`;
  $("modal-title").textContent = c.titulo;
  $("modal-text").textContent = c.texto;

  const media = $("modal-media");
  media.textContent = "";
  if (c.tipo === "foto" && c.media) {
    const img = new Image();
    img.src = c.media; img.alt = c.titulo; img.loading = "lazy";
    img.onerror = () => img.remove(); // si falta el archivo, no se muestra roto
    media.appendChild(img);
  } else if (c.tipo === "audio" && c.media) {
    const a = document.createElement("audio");
    a.controls = true; a.preload = "none"; a.src = c.media;
    a.setAttribute("aria-label", "Mensaje de audio del día " + c.dia);
    media.appendChild(a);
  }

  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("open"));
  $("close-modal").focus();
  document.body.style.overflow = "hidden";

  if (!guardado(c.dia)) {
    guardar(c.dia);
    setTimeout(() => { tarjeta.classList.add("opened"); tarjeta.setAttribute("aria-label", `Día ${c.dia}: ${c.titulo}, ya abierta`); }, 350);
    corazones();
  }
}
function cerrar() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => { modal.hidden = true; }, 450);
  if (ultimoFoco) ultimoFoco.focus();
}
$("close-modal").addEventListener("click", cerrar);
modal.addEventListener("click", (e) => { if (e.target === modal) cerrar(); });
document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") cerrar();
  if (e.key === "Tab") { // mantiene el foco dentro del modal
    const f = [...modal.querySelectorAll("button, audio")];
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }
});

// Corazones al abrir por primera vez
function corazones() {
  if (reducido) return;
  for (let i = 0; i < 16; i++) {
    const h = document.createElement("span");
    h.className = "burst"; h.textContent = "♥";
    const ang = (Math.PI * 2 * i) / 16, dist = 120 + Math.random() * 140;
    h.style.setProperty("--bx", Math.cos(ang) * dist + "px");
    h.style.setProperty("--by", Math.sin(ang) * dist - 40 + "px");
    h.style.setProperty("--br", (Math.random() * 60 - 30) + "deg");
    h.style.fontSize = 14 + Math.random() * 18 + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1500);
  }
}

// Pétalos que caen de fondo (pocos, lentos)
if (!reducido) {
  const cont = $("petals");
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "%";
    p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    p.style.setProperty("--rot", (360 + Math.random() * 360) + "deg");
    p.style.animationDuration = 14 + Math.random() * 14 + "s";
    p.style.animationDelay = -Math.random() * 20 + "s";
    p.style.transform = `scale(${0.7 + Math.random() * 0.8})`;
    cont.appendChild(p);
  }
}
