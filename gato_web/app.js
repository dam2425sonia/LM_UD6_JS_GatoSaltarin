// 1️. SELECCIÓN DE ELEMENTOS
const gato = document.getElementById('gato');
const btnMover = document.getElementById('btn-mover');

// 2️. FUNCIONES DE LÓGICA
function moverGato() {
    // Obtener tamaño de la ventana
    const anchoMax = window.innerWidth - gato.width;
    const altoMax = window.innerHeight - gato.height;

    // Posiciones aleatorias
    const nuevaX = Math.floor(Math.random() * anchoMax);
    const nuevaY = Math.floor(Math.random() * altoMax);

    // Aplicar nuevas posiciones
    gato.style.left = nuevaX + "px";
    gato.style.top = nuevaY + "px";
}

// 3️. ASIGNACIÓN DE EVENTOS
btnMover.addEventListener('click', moverGato);

// También mover al hacer clic sobre el gato
gato.addEventListener('click', moverGato);
