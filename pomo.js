const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const timeEl = document.getElementById('time');



const startSound = new Audio('dog-bark-179915pomo.mp3');
startBtn.addEventListener('click',()=>{
    startSound.play();
    startTimer();
});
const pauseSound = new Audio('click-2-124467 pomodoro.mp3');
pauseBtn.addEventListener('click',()=>{
    pauseSound.play();
    pauseTimer();
});

const resetSound = new Audio('windows-restart.mp3')
resetBtn.addEventListener('click',()=>{
    resetSound.play();
    resetTimer();

})

let timer = null;
let remaining = 25 * 60;
let running = false;


function formatTime(s){
const m = Math.floor(s/60).toString().padStart(2,'0');
const sec = (s%60).toString().padStart(2,'0');
return `${m}:${sec}`;
}


function updateDisplay(){
timeEl.textContent = formatTime(remaining);
}


function tick(){
if(remaining > 0){
remaining--;
updateDisplay();
} else {
clearInterval(timer);
running = false;
alert("¡Tiempo terminado!");
}
}


function startTimer(){
if(running) return;
timer = setInterval(tick, 1000);
running = true;
}


function pauseTimer(){
clearInterval(timer);
running = false;
}


function resetTimer(){
clearInterval(timer);
running = false;
remaining = 25 * 60;
updateDisplay();
}


startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);


updateDisplay();