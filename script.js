// ==========================================
// CONFIGURACIÓN DE MENSAJES ROMÁNTICOS
// ==========================================
const CONTENIDO_DIAS = [
    { dia: 1, titulo: "El primer día", texto: "Quería empezar este diciembre recordándote lo mucho que te amo." },
    { dia: 2, titulo: "Tu sonrisa", texto: "No hay mejor adorno navideño que verte sonreír cuando te miro." },
    { dia: 3, titulo: "Un abrazo", texto: "Hoy me debes un abrazo de esos que duran hasta que se pasa el frío." },
    { dia: 4, titulo: "Nuestro lugar", texto: "Ese sofá donde nos quedamos dormidos viendo películas. Lo extraño." },
    { dia: 5, titulo: "Tu voz", texto: "Me encanta escucharte hablar de lo que te apasiona." },
    { dia: 6, titulo: "Un detalle", texto: "Preparé algo especial para ti hoy." },
    { dia: 7, titulo: "Nuestros planes", texto: "Sueño con todos los viajes que nos faltan por hacer." },
    { dia: 8, titulo: "Tu risa", texto: "Tu risa es mi sonido favorito en el mundo entero." },
    { dia: 9, titulo: "Un recuerdo", texto: "¿Te acuerdas de nuestro primer beso? Yo lo pienso todo el tiempo." },
    { dia: 10, titulo: "Mi lugar seguro", texto: "A tu lado, cualquier lugar se siente como mi hogar." },
    { dia: 11, titulo: "Te admiro", texto: "Eres la persona más fuerte y brillante que conozco." },
    { dia: 12, titulo: "Detalle", texto: "Hoy tengo una sorpresa preparada para ti." },
    { dia: 13, titulo: "Miradas", texto: "Podría pasar horas solo mirándote y no me cansaría." },
    { dia: 14, titulo: "Cómplices", texto: "Gracias por ser mi compañero/a en cada locura." },
    { dia: 15, titulo: "Un te quiero", texto: "Te quiero más de lo que estas palabras pueden expresar." },
    { dia: 16, titulo: "Tus abrazos", texto: "No hay mejor terapia para un día malo que tus abrazos." },
    { dia: 17, titulo: "Paciencia", texto: "Gracias por aguantar mis días raros con tanto amor." },
    { dia: 18, titulo: "El futuro", texto: "Me emociona pensar en todo lo que nos queda por vivir juntos." },
    { dia: 19, titulo: "Belleza", texto: "Eres lo más hermoso que me ha pasado en la vida." },
    { dia: 20, titulo: "Chocolate caliente", texto: "Prometo prepararte el mejor chocolate caliente de este invierno." },
    { dia: 21, titulo: "Mi paz", texto: "Contigo encontré la calma que no sabía que buscaba." },
    { dia: 22, titulo: "Pequeñas cosas", texto: "Amo los pequeños momentos que construimos día a día." },
    { dia: 23, titulo: "Casi navidad", texto: "Solo un día más para verte abrir el regalo grande." },
    { dia: 24, titulo: "Feliz Nochebuena", texto: "Mi mayor regalo eres tú. Gracias por estar en mi vida un año más. ¡Te amo!" },
];

const dias = Array.from({length: 24}, (_, i) => i + 1);
const grid = document.getElementById('calendar-grid');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('close-modal');
const modalDay = document.getElementById('modal-day-number');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');

const hoy = new Date();
const mesActual = hoy.getMonth() + 1;
const diaActual = hoy.getDate();

dias.forEach(dia => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `<span>${dia}</span>`;

    let estaDesbloqueado = (mesActual === 12 && diaActual >= dia) || (mesActual > 12);
    
    // BORRA LAS DOS BARRAS (//) DE LA SIGUIENTE LÍNEA SI QUIERES PROBAR TODOS LOS DÍAS ANTES DE DICIEMBRE:
    // estaDesbloqueado = true; 

    const yaSeAbrio = localStorage.getItem(`abierto_dia_${dia}`) === 'true';

    if (!estaDesbloqueado) {
        card.classList.add('locked');
    } else {
        if (yaSeAbrio) card.classList.add('opened');
        card.addEventListener('click', () => abrirModal(dia));
    }

    grid.appendChild(card);
});

function abrirModal(dia) {
    const contenido = CONTENIDO_DIAS.find(c => c.dia === dia) || {
        titulo: "Sorpresa",
        texto: "Tengo algo especial para ti hoy."
    };

    modalDay.textContent = `Día ${dia} de Diciembre`;
    modalTitle.textContent = contenido.titulo;
    modalText.textContent = contenido.texto;

    modal.classList.add('active');
    localStorage.setItem(`abierto_dia_${dia}`, 'true');
    
    const cards = document.querySelectorAll('.card');
    const cardIndex = Array.from(cards).findIndex((c, i) => i + 1 === dia);
    if(cardIndex !== -1) cards[cardIndex].classList.add('opened');
}

closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});
