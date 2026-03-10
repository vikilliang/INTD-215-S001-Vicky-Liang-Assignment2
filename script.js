const calendar = document.getElementById("calendar");

let lastMove = Date.now();
let currentDay = 15;

function generateCalendar(){

calendar.innerHTML = "";

for(let i=1;i<=31;i++){

const day = document.createElement("div");
day.classList.add("day");
day.innerText = i;

if(i === currentDay){
day.classList.add("selected");
}

day.addEventListener("mousemove", chaosScroll);
calendar.appendChild(day);
}

}

function chaosScroll(){
const now = Date.now();
const diff = now - lastMove;

lastMove = now;

let jump = Math.floor(diff/25);
if(jump < 1){
jump = 1;
}
currentDay += jump;
if(currentDay > 31){
currentDay = Math.floor(Math.random()*31)+1;
}
generateCalendar();
}
generateCalendar();







