const quotes = [
    { text: '"I am a woman like any other, and I have been through things like any other."', author: "— Jenni Rivera" },
    { text: '"I want to be remembered as a woman who never gave up."', author: "— Jenni Rivera" },
    { text: '"Success is the best revenge for those who didn\'t believe in you."', author: "— Jenni Rivera" }
];

let index = 0;
const textElement = document.getElementById('quote-text');
const authorElement = document.querySelector('.quote-author');

function updateQuote() {
    textElement.style.opacity = 0;
    setTimeout(() => {
        index = (index + 1) % quotes.length;
        textElement.textContent = quotes[index].text;
        authorElement.textContent = quotes[index].author;
        textElement.style.opacity = 1;
    }, 800);
}

setInterval(updateQuote, 5000);
const developers = [
    "Melissa Constanza",
    "Rodrigo Alarcon",
    "Kennet Cruz",
    "Santiago Mena",
    "Diego López"
];

let devIndex = 0;
const devDisplay = document.getElementById('dev-name-display');

function rotateDevelopers() {
    // 1. Desvanecer el nombre actual
    devDisplay.style.opacity = "0";
    devDisplay.style.transform = "translateY(-10px)";

    setTimeout(() => {
        // 2. Cambiar al siguiente nombre
        devDisplay.textContent = developers[devIndex];
        devIndex = (devIndex + 1) % developers.length;

        // 3. Aparecer el nuevo nombre
        devDisplay.style.opacity = "1";
        devDisplay.style.transform = "translateY(0)";
    }, 1000); // Tiempo que tarda en cambiar
}

// Iniciar el ciclo cada 4 segundos
setInterval(rotateDevelopers, 4000);

// Iniciar el primer nombre apenas cargue
window.onload = () => {
    rotateDevelopers();
};