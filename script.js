import{Quizquestion}from"./data/data.js"

/* parte get elemnt from html by id or class*/


const start_btn = document.getElementById("start-btn");
const restart_btn = document.getElementById("restart-btn");
const screen_start = document.querySelector(".screen-start");
const screen_quiz = document.querySelector(".quiz-screen");
const screen_restart = document.querySelector(".restart-screen");
const score_counter = document.getElementById("counter-score");
const total_questions = document.getElementById("total-question-quiz");
const order_question = document.getElementById("order-question");
const question = document.querySelector(".question");
const containerAnswer = document.getElementById("js-container");
const progress = document.querySelector(".progress");
const  finaldegre = document.querySelector(".degree");
const resultScore =  document.getElementById("final-score");
let score = 0;
let indexQuestionCurrent = 0;
let answerDisable = false;
const size = Quizquestion.length;
total_questions.textContent = size;

score_counter.textContent = score;



start_btn.addEventListener('click',startQuiz);
restart_btn.addEventListener('click',restartQuiz);






function startQuiz(){
    indexQuestionCurrent =0;
    score = 0;
    score_counter.textContent = score;
    screen_start.classList.remove("active");
    screen_quiz.classList.add("active");

    ShowAnswer();

}

function ShowAnswer(){
    answerDisable = false;
    const currentQuestion = Quizquestion[indexQuestionCurrent];
    question.textContent = currentQuestion.Question;
    order_question.textContent = indexQuestionCurrent+1;
    let prostagePrograss = (indexQuestionCurrent/size)*100;
    progress.style.width = prostagePrograss+"%";

    containerAnswer.innerHTML = "";

   currentQuestion.answers.forEach((ans)=> {
        const button = document.createElement("button");
        button.textContent = ans.text;
        button.classList.add("containerAnswer");
        button.dataset.correct =ans.current;

        containerAnswer.appendChild(button);

        button.addEventListener("click",checkAnswer);
    });


}
function checkAnswer(event){
    const selctBtn = event.target;
    let isCorrect = selctBtn.dataset.correct === "true";
    Array.from(containerAnswer.children).forEach((btn)=>{
        if(btn.dataset.correct === "true"){
            btn.classList.add("correct");
        }else if(btn === selctBtn ){
            btn.classList.add("incorrect");
        }
    })
    if(isCorrect === true){
        score++;
        score_counter.textContent = score;
    }
    setTimeout(()=>{
        indexQuestionCurrent++;
        if(indexQuestionCurrent < size){
            ShowAnswer();
        }else{
            showResult();
        }
    },1200)
    
    

}

function showResult(){
    screen_quiz.classList.remove("active");
    screen_restart.classList.add("active");
    const max = document.getElementById("max-question");
    max.textContent = size;
    resultScore.textContent = score

    let degre = (score/size)*100;
        if(degre === 100){
            finaldegre.textContent = "Perfect You're a genius";
        }else if(degre >= 80){
            finaldegre.textContent = "Great job! You know stuffi";
        }else if(degre >= 60){
             finaldegre.textContent = "Good effort! keep learning";
        }
        else if(degre >= 40){
             finaldegre.textContent = " Not bad ! try again to imporve!";
        }
        else{ 
            finaldegre.textContent = "Keep studying You'll get better";
        }

    
}

function restartQuiz(){

    screen_restart.classList.remove("active");
    screen_start.classList.add("active");

}