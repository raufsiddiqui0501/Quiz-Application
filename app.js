// Quiz Questions Array
const quesArray = [
    {
        question: "What will be the output of: typeof null?",
        options: ["null", "undefined", "object", "number"],
        answer: "object"
    },
    {
        question: "Which method converts a JSON string into a JavaScript object?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
        answer: "JSON.parse()"
    },
    {
        question: "What is the correct way to declare a constant in JavaScript?",
        options: ["constant x = 10", "const x = 10", "let x = 10", "var x = 10"],
        answer: "const x = 10"
    },
    {
        question: "Which operator is used for strict equality comparison?",
        options: ["==", "===", "=", "!="],
        answer: "==="
    },
    {
        question: "What does the 'spread operator' (...) do?",
        options: [
            "Multiplies numbers",
            "Expands an array or object",
            "Creates a loop",
            "Divides values"
        ],
        answer: "Expands an array or object"
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()"
    },
    {
        question: "What is a closure in JavaScript?",
        options: [
            "A function with no parameters",
            "A function that returns another function",
            "A function that has access to outer scope",
            "A method to close the browser"
        ],
        answer: "A function that has access to outer scope"
    },
    {
        question: "Which keyword is used to handle exceptions in JavaScript?",
        options: ["catch", "try-catch", "error", "exception"],
        answer: "try-catch"
    },
    {
        question: "What does 'NaN' stand for?",
        options: [
            "Not a Number",
            "Null and None",
            "New Array Notation",
            "Negative Absolute Number"
        ],
        answer: "Not a Number"
    },
    {
        question: "Which array method creates a new array with results of calling a function for every array element?",
        options: ["forEach()", "filter()", "map()", "reduce()"],
        answer: "map()"
    }
];

// DOM Elements
const sections = document.querySelectorAll(".section");
const inpName = document.getElementById("inp_name");
const inpEmail = document.getElementById("inp_email");
const inpRoll = document.getElementById("inp_roll");
const inpInst = document.getElementById("inp_inst");

const paraName = document.getElementById("para-name");
const paraEmail = document.getElementById("para-email");
const paraRoll = document.getElementById("para-roll");
const avatarInitial = document.getElementById("avatar-initial");

const ques = document.getElementById("ques");
const opts = document.querySelectorAll("#opt .option-item");
const numb = document.querySelector(".numb");
const ttlqs = document.querySelectorAll(".ttlq");
const btnNext = document.querySelector(".btn-next");
const progressFill = document.getElementById("progress-fill");

const resName = document.getElementById("res-name");
const resEmail = document.getElementById("res-email");
const resRoll = document.getElementById("res-roll");
const resInst = document.getElementById("res-inst");
const ttl = document.getElementById("ttl");
const ra = document.getElementById("ra");
const wa = document.getElementById("wa");
const perc = document.getElementById("perc");
const define = document.querySelector(".define");

const progressValue = document.querySelector(".progress-value");
const progressRingFill = document.querySelector(".progress-ring-fill");

// State Variables
let index = 0;
let correct = 0;
let wrong = 0;

// Section Navigation
function showSection(sectionName) {
    sections.forEach(sec => sec.classList.remove("active"));
    const targetSection = document.querySelector(`[data-section="${sectionName}"]`);
    if (targetSection) {
        targetSection.classList.add("active");
    }
}

// Show Form
function showForm() {
    showSection("form");
}

// Start Quiz - Form Submit
function startQuiz(event) {
    event.preventDefault();
    
    if (!inpName.value || !inpEmail.value || !inpRoll.value || !inpInst.value) {
        alert("Please fill all fields");
        return;
    }

    // Set user info
    paraName.innerText = inpName.value;
    paraEmail.innerText = inpEmail.value;
    paraRoll.innerText = inpRoll.value;
    
    // Set avatar initial
    avatarInitial.innerText = inpName.value.charAt(0).toUpperCase();
    
    // Set total questions
    ttlqs.forEach(el => el.innerText = quesArray.length);

    showSection("start");
}

// Load Question
function loadQuestion() {
    showSection("quiz");
    btnNext.style.display = "none";

    const q = quesArray[index];
    ques.innerText = q.question;
    numb.innerText = index + 1;

    // Update progress bar
    const progress = ((index) / quesArray.length) * 100;
    progressFill.style.width = progress + "%";

    // Set options
    opts.forEach((li, i) => {
        const optionText = li.querySelector(".option-text");
        optionText.innerText = q.options[i];
        li.className = "option-item";
        li.onclick = () => selectOpt(li);
    });
}

// Select Option
function selectOpt(li) {
    // Disable all options
    opts.forEach(o => o.classList.add("disableli"));

    const selectedAnswer = li.querySelector(".option-text").innerText;
    const correctAnswer = quesArray[index].answer;

    if (selectedAnswer === correctAnswer) {
        li.classList.add("correctAns");
        correct++;
    } else {
        li.classList.add("wrongAns");
        wrong++;
        
        // Highlight correct answer
        opts.forEach(o => {
            if (o.querySelector(".option-text").innerText === correctAnswer) {
                o.classList.add("correctAns");
            }
        });
    }

    btnNext.style.display = "flex";
}

// Next Question
function nextQuestion() {
    index++;
    if (index < quesArray.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// Show Result
function showResult() {
    showSection("result");

    // Set user info
    resName.innerText = inpName.value;
    resEmail.innerText = inpEmail.value;
    resRoll.innerText = inpRoll.value;
    resInst.innerText = inpInst.value;

    // Set scores
    ttl.innerText = quesArray.length;
    ra.innerText = correct;
    wa.innerText = wrong;

    // Calculate percentage
    const percent = Math.round((correct / quesArray.length) * 100);
    
    // Set result status
    define.className = "result-status define";
    if (percent >= 60) {
        define.innerText = "Congratulations! You Passed 🎉";
        define.classList.add("pass-para");
    } else {
        define.innerText = "Keep Learning! Try Again 💪";
        define.classList.add("fail-para");
    }

    // Animate circular progress
    animateCircularProgress(percent);
}

// Animate Circular Progress
function animateCircularProgress(targetPercent) {
    const circumference = 2 * Math.PI * 65; // radius = 65
    progressRingFill.style.strokeDasharray = circumference;
    progressRingFill.style.strokeDashoffset = circumference;

    let currentPercent = 0;
    const duration = 2000; // 2 seconds
    const stepTime = 20; // update every 20ms
    const steps = duration / stepTime;
    const increment = targetPercent / steps;

    const timer = setInterval(() => {
        currentPercent += increment;
        
        if (currentPercent >= targetPercent) {
            currentPercent = targetPercent;
            clearInterval(timer);
        }

        // Update text
        progressValue.innerText = Math.round(currentPercent) + "%";

        // Update circle
        const offset = circumference - (currentPercent / 100) * circumference;
        progressRingFill.style.strokeDashoffset = offset;
        
        // Change color based on percentage
        if (currentPercent >= 60) {
            progressRingFill.style.stroke = "#10b981";
        } else {
            progressRingFill.style.stroke = "#ef4444";
        }
    }, stepTime);
}

// Add gradient definition to SVG for circular progress
document.addEventListener('DOMContentLoaded', () => {
    const svg = document.querySelector('.progress-ring');
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', 'gradient');
    gradient.innerHTML = `
        <stop offset="0%" stop-color="#6366f1"/>
        <stop offset="100%" stop-color="#8b5cf6"/>
    `;
    defs.appendChild(gradient);
    svg.insertBefore(defs, svg.firstChild);
});