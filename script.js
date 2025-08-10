const questions = [
    {
        question: "What type of angle measures exactly 90 degrees?",
        options: ["Acute angle", "Obtuse angle", "Right angle", "Straight angle"],
        answer: 2,
        explanation: "A right angle measures exactly 90 degrees and forms a perfect 'L' shape."
    },
    {
        question: "An angle that measures less than 90 degrees is called:",
        options: ["Right angle", "Obtuse angle", "Acute angle", "Reflex angle"],
        answer: 2,
        explanation: "An acute angle is any angle that measures less than 90 degrees."
    },
    {
        question: "How many degrees are in a straight angle?",
        options: ["90°", "180°", "270°", "360°"],
        answer: 1,
        explanation: "A straight angle measures exactly 180 degrees, forming a straight line."
    },
    {
        question: "If two angles add up to 90 degrees, they are called:",
        options: ["Supplementary angles", "Complementary angles", "Vertical angles", "Adjacent angles"],
        answer: 1,
        explanation: "Complementary angles are two angles whose measures add up to 90 degrees."
    },
    {
        question: "An angle that measures between 90 and 180 degrees is called:",
        options: ["Acute angle", "Right angle", "Obtuse angle", "Reflex angle"],
        answer: 2,
        explanation: "An obtuse angle is any angle that measures between 90 and 180 degrees."
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options');
const nextButton = document.getElementById('next-btn');
const resultElement = document.getElementById('result');
const scoreElement = document.getElementById('score-value');

function loadQuestion() {
    const question = questions[currentQuestion];
    questionElement.textContent = `Question ${currentQuestion + 1}: ${question.question}`;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionElement);
    });
    
    nextButton.style.display = 'none';
    resultElement.style.display = 'none';
    selectedOption = null;
}

function selectOption(index) {
    // Remove selected class from all options
    const options = document.querySelectorAll('.option');
    options.forEach(option => option.classList.remove('selected'));
    
    // Add selected class to clicked option
    options[index].classList.add('selected');
    selectedOption = index;
    
    // Show next button
    nextButton.style.display = 'block';
}

function showResult() {
    const question = questions[currentQuestion];
    const isCorrect = selectedOption === question.answer;
    
    if (isCorrect) {
        score++;
        scoreElement.textContent = score;
        resultElement.textContent = 'Correct! ' + question.explanation;
        resultElement.className = 'result correct';
    } else {
        const correctAnswer = question.options[question.answer];
        resultElement.textContent = `Incorrect. The correct answer is: ${correctAnswer}. ${question.explanation}`;
        resultElement.className = 'result wrong';
    }
    
    resultElement.style.display = 'block';
    
    // Disable all options
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    // Update button text for next/last question
    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = 'Finish Quiz';
    } else {
        nextButton.textContent = 'Next Question';
    }
}

function nextQuestion() {
    if (selectedOption === null) return;
    
    // Enable options for next question
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.style.pointerEvents = 'auto';
    });
    
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        // Quiz finished
        const percentage = Math.round((score / questions.length) * 100);
        questionElement.textContent = 'Quiz Completed!';
        optionsContainer.innerHTML = '';
        nextButton.style.display = 'none';
        resultElement.textContent = `Your score: ${score} out of ${questions.length} (${percentage}%)`;
        resultElement.className = 'result';
        resultElement.style.display = 'block';
        
        // Add restart button
        const restartButton = document.createElement('button');
        restartButton.textContent = 'Restart Quiz';
        restartButton.className = 'btn';
        restartButton.onclick = restartQuiz;
        optionsContainer.appendChild(restartButton);
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    scoreElement.textContent = '0';
    loadQuestion();
}

// Event listeners
nextButton.addEventListener('click', () => {
    if (nextButton.textContent === 'Next') {
        showResult();
        nextButton.textContent = currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question';
    } else {
        nextQuestion();
    }
});

// Start the quiz
loadQuestion();
