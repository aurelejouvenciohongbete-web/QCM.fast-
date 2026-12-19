
"use strict";

const CONFIG = Object.freeze({
    productName: "THE REAL AMERICAN ENGLISH CODE",
    productPrice: "3 685 FCFA",
    productUrl: "https://fast-english-mindset.mychariow.shop"
});

const questions = [
    {
        question: 'Que signifie l’expression "Long time no see!" ?',
        answers: [
            "Je ne veux plus te voir.",
            "Ça fait longtemps qu’on ne s’est pas vus.",
            "Je te vois demain.",
            "À bientôt."
        ],
        correct: 1,
        explanation: '"Long time no see!" est une expression familière américaine utilisée pour saluer quelqu’un qu’on n’a pas vu depuis longtemps.'
    },
    {
        question: 'Comment répondre naturellement à "How’s your day going?" ?',
        answers: [
            "It’s going pretty well, thanks!",
            "I am 24 years.",
            "I go to my house.",
            "Yesterday was Monday."
        ],
        correct: 0,
        explanation: '"It’s going pretty well, thanks!" signifie : « Ma journée se passe plutôt bien, merci ! »'
    },
    {
        question: 'Que signifie "I just got caught up with stuff." ?',
        answers: [
            "Je viens de tomber.",
            "J’ai oublié quelque chose.",
            "J’ai été pris par différentes choses.",
            "Je viens de rentrer."
        ],
        correct: 2,
        explanation: '"I got caught up with stuff" signifie qu’on a été occupé ou accaparé par différentes choses.'
    },
    {
        question: 'Quand un Américain dit "I’m drowning in work!", que veut-il dire ?',
        answers: [
            "Je travaille dans une piscine.",
            "Je suis débordé de travail.",
            "Je cherche du travail.",
            "Je déteste mon travail."
        ],
        correct: 1,
        explanation: 'C’est une expression imagée qui signifie qu’on a énormément de travail.'
    },
    {
        question: 'Que signifie "I’m down!" dans une conversation informelle ?',
        answers: [
            "Je suis triste.",
            "Je suis fatigué.",
            "Je suis en bas.",
            "Je suis partant !"
        ],
        correct: 3,
        explanation: '"I’m down!" est une expression familière qui signifie « Je suis partant ! ». Question bonus de vocabulaire.'
    },
    {
        question: 'Quelle phrase signifie : « En fait, je passe une très bonne journée » ?',
        answers: [
            "I am having yesterday.",
            "I actually good day.",
            "I’m actually having a really good day.",
            "I have a day before."
        ],
        correct: 2,
        explanation: '"I’m actually having a really good day" signifie qu’on passe une très bonne journée.'
    },
    {
        question: 'Que signifie "I’ve been feeling a bit down lately." ?',
        answers: [
            "Je me sens un peu triste ces derniers temps.",
            "Je suis tombé récemment.",
            "Je me sens très énergique.",
            "Je suis en retard aujourd’hui."
        ],
        correct: 0,
        explanation: '"Feeling down" signifie se sentir triste ou avoir le moral bas. "Lately" signifie « ces derniers temps ».'
    },
    {
        question: 'Que signifie "I used to play football every day." ?',
        answers: [
            "Je vais jouer au football demain.",
            "Je joue au football maintenant.",
            "Je n’ai jamais joué au football.",
            "Avant, je jouais au football tous les jours."
        ],
        correct: 3,
        explanation: '"Used to" sert à parler d’une habitude passée qui n’est généralement plus d’actualité.'
    },
    {
        question: 'Que signifie "What are your career goals?" ?',
        answers: [
            "Quel est ton âge ?",
            "Quels sont tes objectifs professionnels ?",
            "Où habites-tu ?",
            "Quel est ton métier préféré ?"
        ],
        correct: 1,
        explanation: '"Career goals" désigne les objectifs professionnels ou les ambitions de carrière.'
    },
    {
        question: 'Quelle est la meilleure traduction de "Actions speak louder than words" ?',
        answers: [
            "Les actions parlent très fort.",
            "Les mots sont plus importants que les actes.",
            "Les actes sont plus révélateurs que les paroles.",
            "Il faut parler plus fort."
        ],
        correct: 2,
        explanation: 'Ce proverbe signifie que les actes ont plus de valeur que les simples paroles.'
    },
    {
        question: 'Dans une conversation, que signifie "By the way..." ?',
        answers: [
            "Au fait...",
            "À demain...",
            "Sur le chemin...",
            "De cette manière..."
        ],
        correct: 0,
        explanation: '"By the way" permet d’introduire une information supplémentaire ou de changer légèrement de sujet.'
    },
    {
        question: 'Quelle phrase signifie correctement « J’ai 24 ans » ?',
        answers: [
            "I have 24 years.",
            "I am 24 years.",
            "I have 24 old.",
            "I am 24 years old."
        ],
        correct: 3,
        explanation: 'En anglais, on utilise "I am" pour exprimer son âge : "I am 24 years old."'
    }
];

// Récupération des éléments HTML
const elements = {
    quizCard: document.getElementById("quiz-card"),
    questionCounter: document.getElementById("question-counter"),
    progressPercent: document.getElementById("progress-percent"),
    progressFill: document.getElementById("progress-fill"),
    progressTrack: document.getElementById("progress-track"),
    questionArea: document.getElementById("question-area"),
    questionNumber: document.getElementById("question-number"),
    questionText: document.getElementById("question-text"),
    answers: document.getElementById("answers"),
    feedback: document.getElementById("feedback"),
    nextButton: document.getElementById("next-btn"),
    resultArea: document.getElementById("result-area"),
    finalScore: document.getElementById("final-score"),
    resultTitle: document.getElementById("result-title"),
    resultDescription: document.getElementById("result-description"),
    correctCount: document.getElementById("correct-count"),
    wrongCount: document.getElementById("wrong-count"),
    offerPrice: document.getElementById("offer-price"),
    buyButton: document.getElementById("buy-btn"),
    shareButton: document.getElementById("share-btn"),
    restartButton: document.getElementById("restart-btn"),
    currentYear: document.getElementById("current-year")
};

// Vérification des éléments indispensables
for (const [name, element] of Object.entries(elements)) {
    if (!element) {
        throw new Error(`Élément HTML manquant : ${name}`);
    }
}

// Vérification des questions
if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error("Aucune question disponible.");
}

for (const question of questions) {
    if (
        typeof question.question !== "string" ||
        !Array.isArray(question.answers) ||
        question.answers.length < 2 ||
        !Number.isInteger(question.correct) ||
        question.correct < 0 ||
        question.correct >= question.answers.length
    ) {
        throw new Error("Une question du quiz est mal configurée.");
    }
}

// État du quiz
let currentQuestion = 0;
let score = 0;
let hasAnswered = false;

// Configuration de l'offre
elements.offerPrice.textContent = CONFIG.productPrice;
elements.buyButton.href = CONFIG.productUrl;
elements.currentYear.textContent = new Date().getFullYear();

// Afficher une question
function displayQuestion() {
    const question = questions[currentQuestion];

    hasAnswered = false;

    elements.questionCounter.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    elements.questionNumber.textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")}`;

    elements.questionText.textContent = question.question;

    elements.answers.replaceChildren();
    elements.feedback.replaceChildren();
    elements.feedback.hidden = true;
    elements.nextButton.hidden = true;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-btn";
        button.textContent = answer;
        button.setAttribute("aria-label", answer);

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        elements.answers.appendChild(button);
    });

    updateProgress();
}

// Mise à jour de la progression
function updateProgress() {
    const percentage = Math.round(
        (currentQuestion / questions.length) * 100
    );

    elements.progressPercent.textContent = `${percentage}%`;
    elements.progressFill.style.width = `${percentage}%`;
    elements.progressTrack.setAttribute("aria-valuenow", percentage);
}

// Vérifier la réponse
function selectAnswer(selectedIndex) {
    if (hasAnswered) {
        return;
    }

    hasAnswered = true;

    const question = questions[currentQuestion];
    const buttons = elements.answers.querySelectorAll(".answer-btn");
    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) {
        score++;
    }

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && !isCorrect) {
            button.classList.add("wrong");
        }
    });

    const title = document.createElement("strong");
    title.textContent = isCorrect
        ? "Bonne réponse ! 🎉"
        : "Pas tout à fait !";

    const explanation = document.createElement("p");
    explanation.textContent = question.explanation;

    elements.feedback.replaceChildren(title, explanation);
    elements.feedback.hidden = false;

    elements.nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Voir mes résultats →"
            : "Question suivante →";

    elements.nextButton.hidden = false;
    elements.nextButton.focus();
}

// Passer à la question suivante
function nextQuestion() {
    if (!hasAnswered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

// Afficher les résultats
function showResults() {
    elements.questionArea.hidden = true;
    elements.resultArea.hidden = false;

    const wrongAnswers = questions.length - score;

    elements.finalScore.textContent =
        `${score}/${questions.length}`;

    elements.correctCount.textContent = score;
    elements.wrongCount.textContent = wrongAnswers;

    elements.progressPercent.textContent = "100%";
    elements.progressFill.style.width = "100%";
    elements.progressTrack.setAttribute("aria-valuenow", "100");

    if (score === questions.length) {
        elements.resultTitle.textContent = "Excellent ! 🏆";
        elements.resultDescription.textContent =
            "Score parfait ! Tu maîtrises très bien ces expressions.";
    } else if (score >= 9) {
        elements.resultTitle.textContent = "Très bon travail ! 🔥";
        elements.resultDescription.textContent =
            "Tu as de bonnes bases. Continue à pratiquer pour progresser encore.";
    } else if (score >= 6) {
        elements.resultTitle.textContent = "Pas mal du tout ! 💪";
        elements.resultDescription.textContent =
            "Tu connais déjà plusieurs expressions. Il te reste encore des choses à découvrir.";
    } else {
        elements.resultTitle.textContent = "C'est le début ! 🚀";
        elements.resultDescription.textContent =
            "Ne te décourage pas. Chaque erreur est une occasion d'apprendre.";
    }

    elements.resultArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Recommencer le quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    hasAnswered = false;

    elements.resultArea.hidden = true;
    elements.questionArea.hidden = false;

    displayQuestion();

    elements.quizCard.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Partager le résultat
async function shareResult() {
    const message =
        `J'ai obtenu ${score}/${questions.length} au quiz THE AMERICAN ENGLISH CHALLENGE de FAST ENGLISH MINDSET ! Et toi, quel sera ton score ?`;

    const shareData = {
        title: "THE AMERICAN ENGLISH CHALLENGE",
        text: message,
        url: CONFIG.productUrl
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
            return;
        } catch (error) {
            if (error.name === "AbortError") {
                return;
            }
        }
    }

    try {
        await copyText(`${message}\n${CONFIG.productUrl}`);

        elements.shareButton.textContent = "Résultat copié !";
    } catch (error) {
        window.prompt("Copie ton résultat :", message);
    }
}

// Copier du texte
async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";

    document.body.appendChild(textarea);
    textarea.select();

    const copied = document.execCommand("copy");
    textarea.remove();

    if (!copied) {
        throw new Error("Impossible de copier le texte.");
    }
}

// Événements
elements.nextButton.addEventListener("click", nextQuestion);
elements.restartButton.addEventListener("click", restartQuiz);
elements.shareButton.addEventListener("click", shareResult);

// Initialisation
displayQuestion();
