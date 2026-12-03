
// =====================================
// BOTÓN VOLVER ARRIBA
// =====================================

const backToTop = document.querySelector('#backToTop');

window.addEventListener('scroll', () => {

    backToTop.classList.toggle(
        'visible',
        window.scrollY > 500
    );

});

backToTop.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


// =====================================
// PREGUNTA: ¿JUNTOS HASTA EL FINAL?
// =====================================

const answerArea = document.querySelector('#answerArea');

const yesButton = document.querySelector('#yesButton');

const noButton = document.querySelector('#noButton');

const answerMessage = document.querySelector('#answerMessage');


// =====================================
// MOVIMIENTO DEL BOTÓN NO
// =====================================

function moveNoButton() {

    const areaWidth = answerArea.clientWidth;

    const areaHeight = answerArea.clientHeight;

    const buttonWidth = noButton.offsetWidth;

    const buttonHeight = noButton.offsetHeight;


    // Calculamos el espacio disponible.

    const maxX = Math.max(0, areaWidth - buttonWidth);

    const maxY = Math.max(0, areaHeight - buttonHeight);


    // Generamos una posición aleatoria.

    const randomX = Math.random() * maxX;

    const randomY = Math.random() * maxY;


    // Movemos el botón.

    noButton.style.left = randomX + 'px';

    noButton.style.top = randomY + 'px';

    noButton.style.right = 'auto';

}


// =====================================
// COMPUTADORA: ESCAPA DEL MOUSE
// =====================================

noButton.addEventListener('pointerenter', (event) => {

    if (event.pointerType === 'mouse') {

        moveNoButton();

    }

});


// =====================================
// CELULARES: ESCAPA DEL TOQUE
// =====================================

noButton.addEventListener('touchstart', (event) => {

    event.preventDefault();

    moveNoButton();

}, { passive: false });


// =====================================
// EVITAR SELECCIONAR NO
// =====================================

noButton.addEventListener('click', (event) => {

    event.preventDefault();

    moveNoButton();

});


// =====================================
// BOTÓN SÍ: RESPUESTA ROMÁNTICA
// =====================================

yesButton.addEventListener('click', () => {


    // Mostramos el mensaje.

    answerMessage.textContent =
        '¡Sabía que dirías que sí! ❤️ Te elegiría una y mil veces.';


    // Cambiamos el texto del botón.

    yesButton.textContent = '¡PARA SIEMPRE! ❤️';


    // Ocultamos el botón NO.

    noButton.hidden = true;


    // Activamos una animación.

    yesButton.classList.add('celebrate');


    // Llevamos la pantalla hasta el mensaje.

    answerMessage.scrollIntoView({

        behavior: 'smooth',

        block: 'center'

    });

});
