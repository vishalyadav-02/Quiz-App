const questions = [
    {
        question: "which is larget animal in the world?",
        answers: [
            {text:"shark",correct: false},
             {text:"blue whele",correct: true},
              {text:"Elephant",correct: false},
               {text:"Giraff",correct: false},
        ]
    },
    {
    question: "which is  the smallest continent in the world?",
        answers: [
            {text:"Asia",correct: false},
             {text:"Australia",correct: false},
              {text:"Arctic",correct: true},
               {text:"Africa",correct: false},
        ]
    },
    {
         question: "which is  the smallest country  in the world?",
        answers: [
            {text:"Vatican City",correct: true},
             {text:"Bhutan",correct: false},
              {text:"Nepal",correct: false},
               {text:"Shri Lanka",correct: false},
        ]
    },
     {
    "question": "What is the capital of France?",
    "answers": [
      {"text": "Paris", "correct": true},
      {"text": "Berlin", "correct": false},
      {"text": "Madrid", "correct": false},
      {"text": "Rome", "correct": false}
    ]
  },
  {
    "question": "Which planet is known as the Red Planet?",
    "answers": [
      {"text": "Jupiter", "correct": false},
      {"text": "Mars", "correct": true},
      {"text": "Earth", "correct": false},
      {"text": "Venus", "correct": false}
    ]
  },
  {
    "question": "Who wrote the national anthem of India?",
    "answers": [
      {"text": "Subhas Chandra Bose", "correct": false},
      {"text": "Rabindranath Tagore", "correct": true},
      {"text": "Bankim Chandra Chatterjee", "correct": false},
      {"text": "Sarojini Naidu", "correct": false}
    ]
  },
  {
    "question": "Which is the largest ocean on Earth?",
    "answers": [
      {"text": "Pacific", "correct": true},
      {"text": "Atlantic", "correct": false},
      {"text": "Arctic", "correct": false},
      {"text": "Indian", "correct": false}
    ]
  },
  {
    "question": "Which organ purifies our blood?",
    "answers": [
      {"text": "Lungs", "correct": false},
      {"text": "Liver", "correct": false},
      {"text": "Kidney", "correct": true},
      {"text": "Heart", "correct": false}
    ]
  },
  {
    "question": "What is the national currency of Japan?",
    "answers": [
      {"text": "Yuan", "correct": false},
      {"text": "Dollar", "correct": false},
      {"text": "Yen", "correct": true},
      {"text": "Won", "correct": false}
    ]
  },
  {
    "question": "Which country is known as the Land of the Rising Sun?",
    "answers": [
      {"text": "Thailand", "correct": false},
      {"text": "China", "correct": false},
      {"text": "Japan", "correct": true},
      {"text": "India", "correct": false}
    ]
  },
  {
    "question": "What is H2O commonly known as?",
    "answers": [
      {"text": "Oxygen", "correct": false},
      {"text": "Hydrogen", "correct": false},
      {"text": "Salt", "correct": false},
      {"text": "Water", "correct": true}
    ]
  },
  {
    "question": "Which gas do plants absorb from the atmosphere?",
    "answers": [
      {"text": "Carbon Dioxide", "correct": true},
      {"text": "Oxygen", "correct": false},
      {"text": "Nitrogen", "correct": false},
      {"text": "Helium", "correct": false}
    ]
  },
  {
    "question": "Which is the smallest continent in the world?",
    "answers": [
      {"text": "Asia", "correct": false},
      {"text": "Africa", "correct": false},
      {"text": "Australia", "correct": true},
      {"text": "Arctic", "correct": false}
    ]
  },
  {
    "question": "What is the capital of France?",
    "answers": [
      {"text": "Paris", "correct": true},
      {"text": "Berlin", "correct": false},
      {"text": "Madrid", "correct": false},
      {"text": "Rome", "correct": false}
    ]
  },
  {
    "question": "Which planet is known as the Red Planet?",
    "answers": [
      {"text": "Jupiter", "correct": false},
      {"text": "Mars", "correct": true},
      {"text": "Earth", "correct": false},
      {"text": "Venus", "correct": false}
    ]
  },
  {
    "question": "Who wrote the national anthem of India?",
    "answers": [
      {"text": "Subhas Chandra Bose", "correct": false},
      {"text": "Rabindranath Tagore", "correct": true},
      {"text": "Bankim Chandra Chatterjee", "correct": false},
      {"text": "Sarojini Naidu", "correct": false}
    ]
  },
  {
    "question": "Which is the largest ocean on Earth?",
    "answers": [
      {"text": "Pacific", "correct": true},
      {"text": "Atlantic", "correct": false},
      {"text": "Arctic", "correct": false},
      {"text": "Indian", "correct": false}
    ]
  },
  {
    "question": "Which organ purifies our blood?",
    "answers": [
      {"text": "Lungs", "correct": false},
      {"text": "Liver", "correct": false},
      {"text": "Kidney", "correct": true},
      {"text": "Heart", "correct": false}
    ]
  },
  {
    "question": "What is the national currency of Japan?",
    "answers": [
      {"text": "Yuan", "correct": false},
      {"text": "Dollar", "correct": false},
      {"text": "Yen", "correct": true},
      {"text": "Won", "correct": false}
    ]
  },
  {
    "question": "Which country is known as the Land of the Rising Sun?",
    "answers": [
      {"text": "Thailand", "correct": false},
      {"text": "China", "correct": false},
      {"text": "Japan", "correct": true},
      {"text": "India", "correct": false}
    ]
  },
  {
    "question": "What is H2O commonly known as?",
    "answers": [
      {"text": "Oxygen", "correct": false},
      {"text": "Hydrogen", "correct": false},
      {"text": "Salt", "correct": false},
      {"text": "Water", "correct": true}
    ]
  },
  {
    "question": "Which gas do plants absorb from the atmosphere?",
    "answers": [
      {"text": "Carbon Dioxide", "correct": true},
      {"text": "Oxygen", "correct": false},
      {"text": "Nitrogen", "correct": false},
      {"text": "Helium", "correct": false}
    ]
  }
];
const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0 ;
function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();

}
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + " ."+ currentQuestion.question;
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.correct)
        {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
        });
}
function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild)
    }
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const iscorrect = selectedBtn.dataset.correct==="true";
    if(iscorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display = "block";
}
function showScore(){
    resetState();
    questionElement.innerHTML = `you Scored ${score} out of ${questions.length}`;
    nextButton.innerHTML = "play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}
nextButton.addEventListener("click",()=> {
    if(currentQuestionIndex<questions.length)
    {
        handleNextButton();
    }else{
        startQuiz();
    }
})
startQuiz();