const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownContent = document.getElementById('dropdownContent');

dropdownBtn.addEventListener('click', () =>{
    dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
})

window.addEventListener('click', (e) => {
    if(!dropdownBtn.contains(e.target)){
        dropdownContent.style.display = 'none';
    }
});

let timerInterval;
let totalSeconds = 25 * 60;
let isRunning = false;
let currentMode = "Pomodoro";

const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('start');
const resetBtn = document.getElementById('reset');
const alarmSound = new Audio("alarm.mp3");
alarmSound.volume = 0.1;

const pomodoroOption = document.getElementById('pomodoroOption');
const shortBreakOption = document.getElementById('shortBreakOption');
const longBreakOption = document.getElementById('longBreakOption');


function updateDisplay(){
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');
}

function startTimer(){
    if(isRunning) return;
    isRunning = true;
    timerInterval = setInterval(() => {
        if(totalSeconds > 0){
            totalSeconds--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
            isRunning = false;
            alarmSound.play();
        }
    }, 1000);
}

function resetTimer(){
    clearInterval(timerInterval);
    isRunning = false;  
    switch(currentMode){
        case "Pomodoro":
            totalSeconds = 25 * 60;
            break;

        case "Short Break":
            totalSeconds = 5 * 60;
            break;
        case "Long Break":
            totalSeconds = 30 * 60;
            break;
    }   
    updateDisplay();
}

pomodoroOption.addEventListener('click', () => {
    currentMode = "Pomodoro";
    totalSeconds = 25 * 60;
    updateDisplay();
    dropdownContent.style.display = 'none';
});

shortBreakOption.addEventListener('click', () => {
    currentMode = "Short Break";
    totalSeconds = 5 * 60;
    updateDisplay();
    dropdownContent.style.display = 'none';
});

longBreakOption.addEventListener('click', () => {
    currentMode = "Long Break";
    totalSeconds = 0.1 * 60;
    updateDisplay();
    dropdownContent.style.display = 'none';
});

startBtn.addEventListener('click', ()=> {
    startTimer();
    
});
resetBtn.addEventListener('click', ()=> {
    resetTimer();
    alarmSound.pause();
});



updateDisplay();