const riddles = [
    {
        question: "Que es rojo y malo para los dientes?",
        answer: "ladrillo"
    },
    {
        question: "Por que la gallina cruzo la calle?",
        answer: "porque queria llegar al otro lado donde estaba su amado el galloncio perez"
    },
    {
        question: "a que hora es la hora de la desaparicion?",
        answer: "a las 2:17am"
    },
    {
        question: "por que el gibran esta tan guapo?",
        answer: "asi lo quiso diosito"
    },
    {
        question: "Agua no pasa por mi casa",
        answer: "itza"
    },
    {
        question: "Tengo agujas pero no se coser",
        answer: "reloj"
    },
    {
        question: "Siempre va hacia arriba y nunca hacia abajo",
        answer: "edad"
    },
    {
        question: "Cuatro patas tiene y no puede andar",
        answer: "mesa"
    },
    {
        question: "Largo, largo y siempre esta en el hocico del memo",
        answer: "lengua"
    },
    {
        question: "Es cafe y da leche",
        answer: "Coco"
    },
];

let currentRiddle;
let correctAnswer = 0;

function loadNewRiddle() {
    currentRiddle = riddles[Math.floor(Math.random() * riddles.length)]
    const riddleElement = document.getElementById("riddle");
    if (riddleElement) riddleElement.textContent = currentRiddle.question;
    const input = document.getElementById("answer-input");
    if (input) {
        input.value = "";
        input.focus();
    }

    const result = document.getElementById("result");
    if (result) result.textContent = "";
}

document.addEventListener("DOMContentLoaded", function () {
    loadNewRiddle();
    const input = document.getElementById("answer-input");
    if (input) {
        input.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                checkAnswer();
            }
        });
    }

});

function checkAnswer() {
    const inputElement = document.getElementById("answer-input");
    if (!inputElement) return;
    const raw = inputElement.value || "";
    const userAnswer = raw.trim().toLowerCase();
    const resultElement = document.getElementById("result");

    if (!currentRiddle) {
        if (resultElement) {
            resultElement.textContent = "Adivina adivinador no hay adivinanzas salte alv!";
            resultElement.style.color = "orange";
        }
        return;
    }
    if (!userAnswer) {
        if (resultElement) {
            resultElement.textContent = "Escribe una respuesta";
            resultElement.style.color = "orange";
        }
        return;
    }
    if (userAnswer === currentRiddle.answer.toLowerCase()) {
        if (resultElement) {
            resultElement.textContent = "Correcto!";
            resultElement.style.color = "green";
        }
        correctAnswer++;
        const scoreElement = document.getElementById("correctCount");
        if (scoreElement) scoreElement.textContent = String(correctAnswer);
        setTimeout(loadNewRiddle, 2000);
    } else {
            if (resultElement) {
                resultElement.textContent = "Esa no es bro";
                resultElement.style.color = "red";
        }
        inputElement.focus();
    }
}