const levels = [

{
sentence: "Jack sometimes cycles to school.",
display: "Jack ______ cycles to school.",
answer: "sometimes",
audio: "audio/mission3_1.mp3"
},

{
sentence: "Emma always has breakfast at home.",
display: "Emma ______ has breakfast at home.",
answer: "always",
audio: "audio/mission3_2.mp3"
},

{
sentence: "Pete often does his homework in his bedroom.",
display: "Pete ______ does his homework in his bedroom.",
answer: "often",
audio: "audio/mission3_3.mp3"
},

{
sentence: "I usually play in the park.",
display: "I ______ play in the park.",
answer: "usually",
audio: "audio/mission3_4.mp3"
},

{
sentence: "We never watch TV in the morning.",
display: "We ______ watch TV in the morning.",
answer: "never",
audio: "audio/mission3_5.mp3"
},

{
sentence: "My parents sometimes go out with their friends.",
display: "My parents ______ go out with their friends.",
answer: "sometimes",
audio: "audio/mission3_6.mp3"
}

];

let currentLevel = 0;
let timer = 0;
let stars = 0;
let mistakes = 0;

const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const sentenceElement = document.getElementById("sentence");
const feedbackElement = document.getElementById("feedback");
const answerInput = document.getElementById("answerInput");

setInterval(() => {
timer++;
timerElement.innerText = `TIME: ${timer}s`;
}, 1000);

function loadLevel() {

if(currentLevel >= levels.length){

document.querySelector(".game-card").innerHTML = `
<h1 class="final-title">🏆 MISSION COMPLETE! 🏆</h1>

<h2>You finished all levels!</h2>

<h2>Stars: ${stars}/${levels.length} ⭐</h2>

<h2>Time: ${timer} seconds</h2>

<h2>Continue with the next mission!</h2>
`;

return;
}

sentenceElement.innerHTML = levels[currentLevel].display;

scoreElement.innerText =
`LEVEL: ${currentLevel + 1}/${levels.length}`;

answerInput.value = "";
feedbackElement.innerHTML = "";
}

function playAudio(){

const audio = new Audio(levels[currentLevel].audio);
audio.play();

}

function checkAnswer(){

const userAnswer =
answerInput.value.trim().toLowerCase();

const correctAnswer =
levels[currentLevel].answer.toLowerCase();

if(userAnswer === correctAnswer){

stars++;

feedbackElement.innerHTML =
`<div class="correct">⭐ CORRECT! ⭐</div>`;

setTimeout(() => {
currentLevel++;
loadLevel();
}, 1500);

}else{

mistakes++;

feedbackElement.innerHTML =
`<div class="wrong">❌ WRONG! TRY AGAIN ❌</div>`;

}

}

loadLevel();