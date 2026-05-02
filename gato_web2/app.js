// 1️ SELECCIÓN DE ELEMENTOS
const gato = document.getElementById('gato');

// 2️ VARIABLES DE MOVIMIENTO
let x = 50; // posición horizontal inicial
let y = 50; // posición vertical inicial
let dx = 3; // velocidad horizontal
let dy = 2; // velocidad vertical

// 3️ FUNCIÓN DE MOVIMIENTO
function moverGato() {
    // Tamaño de ventana
    const anchoMax = window.innerWidth - gato.width;
    const altoMax = window.innerHeight - gato.height;

    // Actualizar posición
    x += dx;
    y += dy;

    // Rebote en los bordes
    if (x <= 0 || x >= anchoMax) dx = -dx;
    if (y <= 0 || y >= altoMax) dy = -dy;

    // Aplicar posición
    gato.style.left = x + "px";
    gato.style.top = y + "px";

    requestAnimationFrame(moverGato); // siguiente frame
}

// 4️ INICIALIZACIÓN
moverGato();
