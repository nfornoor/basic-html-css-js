let examQuestions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        answer: "Mars"
    },
    {
        question: "Who wrote 'Hamlet'?",
        options: ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"],
        answer: "William Shakespeare"
    }
];
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

let result = getRandomInt(0, examQuestions.length);

document.getElementById("question").innerText = examQuestions[result].question;
let optionsList = document.getElementById("options");
examQuestions[result].options.forEach(option => {
    let li = document.createElement("li");
    li.innerText = option;
    optionsList.appendChild(li);
});

// Answer functionality
document.getElementById("show-answer-btn").addEventListener("click", function() {
    let answerDiv = document.getElementById("answer");
    answerDiv.innerHTML = "<strong>Answer: " + examQuestions[result].answer + "</strong>";
    answerDiv.style.display = "block";
    this.style.display = "none";
});
