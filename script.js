
"use strict";

// ==========================================
// CONFIGURATION DES LIENS CHARIOW
// ==========================================

// Remplace ces deux liens par les véritables liens
// de vente de tes produits sur Chariow.

const PRODUCT_LINKS = {
    speak: "https://fast-english-mindset.mychariow.shop",
    real: "https://fast-english-mindset.mychariow.shop"
};

// ==========================================
// BASE DE DONNEES DES DEUX QUIZ
// ==========================================

const quizzes = [

    // ======================================
    // QUIZ 1 : SPEAK AMERICAN ENGLISH NATURALLY
    // ======================================

    {
        title: "Speak American English Naturally",
        label: "QUIZ 01",
        productLink: PRODUCT_LINKS.speak,

        questions: [

            {
                category: "GREETINGS",
                question: "What does the expression 'What's up?' mean?",
                answers: [
                    "Qu'est-ce qui se passe ? / Quoi de neuf ?",
                    "Où vas-tu ?",
                    "Quelle heure est-il ?",
                    "Que veux-tu acheter ?"
                ],
                correct: 0,
                explanation: "'What's up?' est une expression informelle américaine utilisée pour saluer quelqu'un et demander des nouvelles."
            },

            {
                category: "INTRODUCTIONS",
                question: "Someone says: 'Nice to meet you!' What is the most natural reply?",
                answers: [
                    "See you tomorrow!",
                    "Nice to meet you too!",
                    "I'm going home.",
                    "What time is it?"
                ],
                correct: 1,
                explanation: "'Nice to meet you too!' signifie également enchanté(e) de te rencontrer."
            },

            {
                category: "EVERYDAY EXPRESSIONS",
                question: "What does 'No worries' mean in everyday American English?",
                answers: [
                    "Je suis inquiet.",
                    "Je ne sais pas.",
                    "Pas de souci.",
                    "Je suis fatigué."
                ],
                correct: 2,
                explanation: "'No worries' est une expression naturelle qui signifie pas de souci ou ce n'est pas grave."
            },

            {
                category: "ORDERING COFFEE",
                question: "You want to order a coffee politely. Which sentence is the best choice?",
                answers: [
                    "Give me coffee!",
                    "I take coffee now!",
                    "Coffee, immediately!",
                    "Can I get a coffee, please?"
                ],
                correct: 3,
                explanation: "'Can I get a coffee, please?' est une manière naturelle et polie de commander."
            },

            {
                category: "DIRECTIONS",
                question: "What does 'Take a left' mean?",
                answers: [
                    "Tournez à gauche.",
                    "Continuez tout droit.",
                    "Tournez à droite.",
                    "Faites demi-tour."
                ],
                correct: 0,
                explanation: "'Take a left' signifie tourner à gauche. 'Take a right' signifie tourner à droite."
            },

            {
                category: "MONEY",
                question: "In American informal English, what does 'Twenty bucks' mean?",
                answers: [
                    "Vingt euros.",
                    "Vingt dollars.",
                    "Vingt billets de banque.",
                    "Vingt centimes."
                ],
                correct: 1,
                explanation: "'Buck' est un terme informel américain utilisé pour désigner un dollar."
            },

            {
                category: "TIME",
                question: "What time is 'a quarter past five'?",
                answers: [
                    "5:30",
                    "4:45",
                    "5:15",
                    "5:45"
                ],
                correct: 2,
                explanation: "'A quarter past five' signifie cinq heures quinze, soit un quart d'heure après cinq heures."
            },

            {
                category: "WEATHER",
                question: "What does 'It's pouring outside' mean?",
                answers: [
                    "Il fait très chaud.",
                    "Il neige dehors.",
                    "Il y a beaucoup de vent.",
                    "Il pleut des cordes."
                ],
                correct: 3,
                explanation: "'It's pouring' signifie qu'il pleut très fort."
            },

            {
                category: "MAKING PLANS",
                question: "Your friend says: 'Saturday works for me.' What does that mean?",
                answers: [
                    "Samedi me convient.",
                    "Je travaille samedi.",
                    "Samedi est difficile.",
                    "Je ne suis pas disponible samedi."
                ],
                correct: 0,
                explanation: "'Saturday works for me' signifie que samedi est un jour qui convient à ton interlocuteur."
            },

            {
                category: "CONTRACTIONS",
                question: "What is the standard full form of 'gonna'?",
                answers: [
                    "Going over",
                    "Going to",
                    "Got to",
                    "Gone away"
                ],
                correct: 1,
                explanation: "'Gonna' est une contraction orale informelle de 'going to', généralement utilisée pour parler du futur."
            }

        ]
    },

    // ======================================
    // QUIZ 2 : REAL AMERICAN ENGLISH FOR EVERYDAY LIFE
    // ======================================

    {
        title: "Real American English for Everyday Life",
        label: "QUIZ 02",
        productLink: PRODUCT_LINKS.real,

        questions: [

            {
                category: "NATURAL EXPRESSIONS",
                question: "Which expression is a natural way to say that you are having a very good day?",
                answers: [
                    "I am day very good.",
                    "My day is much happy.",
                    "It's been a great day so far.",
                    "I have a goodly day."
                ],
                correct: 2,
                explanation: "'It's been a great day so far' est une expression naturelle pour dire que ta journée se passe très bien jusqu'ici."
            },

            {
                category: "THINK IN ENGLISH",
                question: "What is the main problem with translating every sentence mentally from French into English?",
                answers: [
                    "It makes you speak too quickly.",
                    "It can slow down your responses and interrupt fluency.",
                    "It automatically improves your pronunciation.",
                    "It eliminates the need to learn vocabulary."
                ],
                correct: 1,
                explanation: "La traduction mentale permanente ralentit la production des phrases et peut interrompre le fil d'une conversation."
            },

            {
                category: "COLLOCATIONS",
                question: "Which expression is the natural English collocation?",
                answers: [
                    "Do a mistake",
                    "Make a photo",
                    "Do a photograph",
                    "Make a mistake"
                ],
                correct: 3,
                explanation: "On dit 'make a mistake', et non 'do a mistake'. C'est une collocation anglaise naturelle."
            },

            {
                category: "DAILY ROUTINES",
                question: "How do you naturally say 'Je prends une douche' in English?",
                answers: [
                    "I take a shower.",
                    "I make a shower.",
                    "I do a shower.",
                    "I get a showering."
                ],
                correct: 0,
                explanation: "'Take a shower' est l'expression courante pour dire prendre une douche."
            },

            {
                category: "FREQUENCY ADVERBS",
                question: "Which sentence correctly uses the adverb 'always'?",
                answers: [
                    "I eat always breakfast.",
                    "I always eat breakfast.",
                    "Always I breakfast eat.",
                    "I eat breakfast always do."
                ],
                correct: 1,
                explanation: "Dans cette phrase, 'always' se place avant le verbe principal 'eat'."
            },

            {
                category: "PERSONAL INFORMATION",
                question: "Which sentence correctly expresses your age in English?",
                answers: [
                    "I have 24 years.",
                    "I am have 24.",
                    "I am 24 years old.",
                    "I have 24 years old."
                ],
                correct: 2,
                explanation: "En anglais, on utilise le verbe 'to be' pour exprimer son âge : 'I am 24 years old'."
            },

            {
                category: "PAST HABITS",
                question: "What does 'I used to play football every day' express?",
                answers: [
                    "Je vais jouer au football tous les jours.",
                    "Je suis en train de jouer au football.",
                    "Je joue actuellement tous les jours.",
                    "J'avais l'habitude de jouer au football tous les jours."
                ],
                correct: 3,
                explanation: "'Used to + verb' permet de parler d'une habitude passée qui n'est généralement plus actuelle."
            },

            {
                category: "EXPRESSING OPINIONS",
                question: "Which expression is appropriate for disagreeing politely?",
                answers: [
                    "I see it differently.",
                    "You know nothing.",
                    "You're completely stupid.",
                    "Your opinion is useless."
                ],
                correct: 0,
                explanation: "'I see it differently' permet d'exprimer un désaccord sans attaquer personnellement son interlocuteur."
            },

            {
                category: "BUILDING FLUENCY",
                question: "You forget an English word during a conversation. According to the book, what should you do?",
                answers: [
                    "Stop talking immediately.",
                    "Describe the word using other words.",
                    "Apologize repeatedly.",
                    "Translate the entire conversation into French."
                ],
                correct: 1,
                explanation: "La circumlocution consiste à décrire un mot oublié avec d'autres mots pour maintenir la communication."
            },

            {
                category: "90-DAY ACTION PLAN",
                question: "What is the main objective of the first 30 days in the 90-day plan?",
                answers: [
                    "Speak perfectly without mistakes.",
                    "Stop learning new vocabulary.",
                    "Reduce French translation habits and start thinking in English.",
                    "Memorize an entire English dictionary."
                ],
                correct: 2,
                explanation: "Les 30 premiers jours servent à réduire la traduction mentale et à commencer à penser directement en anglais."
            }

        ]
    }

];

// ==========================================
// VARIABLES DU QUIZ
// ==========================================

let currentQuiz = 0;
let currentQuestion = 0;
let score = 0;
let answered = false;

// ==========================================
// ELEMENTS HTML
// ==========================================

const selection = document.getElementById("selection");
const quizArea = document.getElementById("quizArea");
const resultArea = document.getElementById("resultArea");

const quizLabel = document.getElementById("quizLabel");
const questionCounter = document.getElementById("questionCounter");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");

const category = document.getElementById("category");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");

// ==========================================
// DEMARRER UN QUIZ
// ==========================================

function startQuiz(index) {

    if (index !== 0 && index !== 1) {
        return;
    }

    currentQuiz = index;
    currentQuestion = 0;
    score = 0;
    answered = false;

    selection.classList.add("hidden");
    resultArea.classList.add("hidden");
    quizArea.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    quizLabel.textContent = quizzes[currentQuiz].label;

    displayQuestion();
}

// ==========================================
// AFFICHER UNE QUESTION
// ==========================================

function displayQuestion() {

    const quiz = quizzes[currentQuiz];
    const q = quiz.questions[currentQuestion];

    answered = false;

    const total = quiz.questions.length;
    const number = currentQuestion + 1;
    const percentage = Math.round((number / total) * 100);

    questionCounter.textContent = `Question ${number}/${total}`;

    progressPercent.textContent = `${percentage}%`;
    progressBar.style.width = `${percentage}%`;

    category.textContent = q.category;
    questionText.textContent = q.question;

    answersContainer.innerHTML = "";

    feedback.classList.add("hidden");
    nextButton.classList.add("hidden");

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersContainer.appendChild(button);

    });

}

// ==========================================
// VERIFIER LA REPONSE
// ==========================================

function checkAnswer(selectedIndex) {

    if (answered) {
        return;
    }

    answered = true;

    const q = quizzes[currentQuiz].questions[currentQuestion];

    const buttons = answersContainer.querySelectorAll(".answer-btn");

    const isCorrect = selectedIndex === q.correct;

    if (isCorrect) {
        score++;
    }

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === q.correct) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && !isCorrect) {
            button.classList.add("wrong");
        }

    });

    feedback.classList.remove("hidden");

    if (isCorrect) {

        feedback.innerHTML = `
            <strong>✓ Excellent! Correct answer.</strong>
            ${q.explanation}
        `;

    } else {

        feedback.innerHTML = `
            <strong>✗ Not quite! Let's learn.</strong>
            ${q.explanation}
        `;

    }

    nextButton.classList.remove("hidden");

    if (currentQuestion === quizzes[currentQuiz].questions.length - 1) {
        nextButton.textContent = "See my results →";
    } else {
        nextButton.textContent = "Next question →";
    }

}

// ==========================================
// QUESTION SUIVANTE
// ==========================================

function nextQuestion() {

    if (!answered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < quizzes[currentQuiz].questions.length) {

        displayQuestion();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {

        showResults();

    }

}

// ==========================================
// AFFICHER LES RESULTATS
// ==========================================

function showResults() {

    quizArea.classList.add("hidden");
    resultArea.classList.remove("hidden");

    const quiz = quizzes[currentQuiz];

    const total = quiz.questions.length;
    const wrong = total - score;

    const percentage = (score / total) * 100;

    document.getElementById("resultTitle").textContent =
        "Your results";

    document.getElementById("finalScore").textContent =
        `${score}/${total}`;

    document.getElementById("correctAnswers").textContent =
        score;

    document.getElementById("wrongAnswers").textContent =
        wrong;

    const message = document.getElementById("resultMessage");
    const description = document.getElementById("resultDescription");

    if (percentage === 100) {

        message.textContent = "Outstanding performance!";

        description.textContent =
            "Excellent travail ! Tu maîtrises les notions évaluées dans ce quiz. Continue à pratiquer pour consolider tes acquis.";

    } else if (percentage >= 80) {

        message.textContent = "Great job!";

        description.textContent =
            "Tu possèdes de bonnes connaissances. Quelques points méritent encore d'être approfondis.";

    } else if (percentage >= 60) {

        message.textContent = "Good progress!";

        description.textContent =
            "Tu as déjà de bonnes bases, mais il reste des expressions et des structures à travailler.";

    } else if (percentage >= 40) {

        message.textContent = "Keep learning!";

        description.textContent =
            "Tu es sur la bonne voie. Il est temps de renforcer ton vocabulaire et tes réflexes en anglais.";

    } else {

        message.textContent = "Your journey starts here!";

        description.textContent =
            "Ce résultat révèle plusieurs notions à travailler. C'est justement une bonne occasion de progresser avec une méthode structurée.";

    }

    // Recommandation commerciale

    const recommendationTitle =
        document.getElementById("recommendationTitle");

    const recommendationText =
        document.getElementById("recommendationText");

    const buyButton =
        document.getElementById("buyButton");

    if (currentQuiz === 0) {

        recommendationTitle.textContent =
            "Speak American English Naturally";

        recommendationText.textContent =
            "Découvre 50 histoires illustrées pour apprendre à utiliser l'anglais américain dans les conversations, les situations quotidiennes, les études, le travail et les voyages.";

    } else {

        recommendationTitle.textContent =
            "Real American English for Everyday Life";

        recommendationText.textContent =
            "Découvre une méthode pratique pour réduire la traduction mentale, développer tes réflexes en anglais et communiquer plus naturellement au quotidien.";

    }

    buyButton.href = quiz.productLink;

    buyButton.textContent = "Discover the ebook →";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ==========================================
// RECOMMENCER LE QUIZ
// ==========================================

function restartQuiz() {

    startQuiz(currentQuiz);

}

// ==========================================
// RETOUR A L'ACCUEIL
// ==========================================

function goHome() {

    quizArea.classList.add("hidden");
    resultArea.classList.add("hidden");
    selection.classList.remove("hidden");

    currentQuestion = 0;
    score = 0;
    answered = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
