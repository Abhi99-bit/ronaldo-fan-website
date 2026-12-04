// Cristiano Ronaldo quiz for Assignment 5 & 6.
const questions = [
    {
        question: "Which country does Cristiano Ronaldo represent?",
        choices: ["Spain", "Portugal", "Brazil"],
        answer: 1
    },
    {
        question: "Which club did Ronaldo join in 2009?",
        choices: ["Real Madrid", "Juventus", "Chelsea"],
        answer: 0
    },
    {
        question: "Which club did Ronaldo play for immediately before returning to Manchester United in 2021?",
        choices: ["Sporting CP", "Juventus", "Barcelona"],
        answer: 1
    }
];

const quiz = document.querySelector("#ronaldo-quiz");
const questionContainer = document.querySelector("#quiz-questions");
const result = document.querySelector("#quiz-result");
const feedback = document.querySelector("#quiz-feedback");

// Build the quiz using semantic form controls and readable labels.
function showQuestions() {
    for (let i = 0; i < questions.length; i++) {
        const fieldset = document.createElement("fieldset");
        const legend = document.createElement("legend");
        legend.textContent = (i + 1) + ". " + questions[i].question;
        fieldset.appendChild(legend);

        for (let j = 0; j < questions[i].choices.length; j++) {
            const label = document.createElement("label");
            label.className = "quiz-choice";
            label.htmlFor = "question-" + i + "-choice-" + j;

            const input = document.createElement("input");
            input.type = "radio";
            input.id = label.htmlFor;
            input.name = "question-" + i;
            input.value = String(j);

            label.appendChild(input);
            label.appendChild(document.createTextNode(" " + questions[i].choices[j]));
            fieldset.appendChild(label);
        }
        questionContainer.appendChild(fieldset);
    }
}

// Score the answers, show the result, and explain each answer on the page.
function checkAnswers(event) {
    event.preventDefault();
    let score = 0;
    feedback.replaceChildren();

    for (let i = 0; i < questions.length; i++) {
        const selected = quiz.querySelector('input[name="question-' + i + '"]:checked');
        if (selected === null) {
            result.textContent = "Please answer all three questions before checking your score.";
            feedback.replaceChildren();
            return;
        }
    }

    for (let i = 0; i < questions.length; i++) {
        const selected = quiz.querySelector('input[name="question-' + i + '"]:checked');
        const message = document.createElement("p");
        if (selected.value === String(questions[i].answer)) {
            score++;
            message.textContent = "Question " + (i + 1) + ": Correct!";
        } else {
            message.textContent = "Question " + (i + 1) + ": Not quite. Correct answer: " + questions[i].choices[questions[i].answer] + ".";
        }
        feedback.appendChild(message);
    }
    result.textContent = "You scored " + score + " out of " + questions.length + ".";
}

// Clear old results when a visitor resets the quiz.
function resetQuiz() {
    result.textContent = "";
    feedback.replaceChildren();
}

showQuestions();
quiz.addEventListener("submit", checkAnswers);
quiz.addEventListener("reset", resetQuiz);
