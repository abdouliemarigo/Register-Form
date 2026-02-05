
/*
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn = document.getElementById("resetBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const countLabel = document.getElementById("countLabel");
let count = 0;

increaseBtn.onclick = function(){ 
    count++;
    countLabel.textContent = count;
}
resetBtn.onclick = function(){ 
    count =0;
    countLabel.textContent = count;
}
decreaseBtn.onclick = function(){ 
    count--;
    countLabel.textContent = count;
}
    */



/*
const display = document.getElementById("display");

function appendToDisplay(input){ 
    display.value += input;

}

function clearDisplay(){ 
  display.value = "";
}

function calculate(){ 
    try{ 
        display.value = eval(display.value);
    }
catch (error){ 
    display.value = "Error";
}
}
*/

/*
function updateClock(){ 

const now = new Date()
let hours = now.getHours();
const meridiem = hours >= 12 ? "pm" : "am" ; 
hours = hours  % 12 || 12 ; 
hours = hours .toString().padStart(2, 0);
const minutes = now.getMinutes().toString().padStart(2, 0);
const seconds = now.getSeconds().toString().padStart(2, 0);
const timeString = `${hours}:${minutes}:${seconds}`;
document.getElementById("clock").textContent = timeString;
}
updateClock();
setInterval(updateClock, 1000);
*/

/*  TIMER

const display = document.getElementById("display");
let timer= null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

function start(){ 
if(!isRunning){ 
    startTime = Date.now() - elapsedTime;
timer = setInterval(update,10);
isRunning = true;
}

}
function stop(){ 
    if(isRunning){ 
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }

}

function reset(){ 
    clearInterval(timer);
 startTime = 0;
 elapsedTime = 0;
 isRunning = false;
 display.textContent = "00:00:00:00";
}
function update(){ 
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor( elapsedTime /(1000 * 60)% 60);
    let seconds = Math.floor(elapsedTime / 1000 % 60);
    let milliseconds = Math.floor(elapsedTime % 1000 / 10);

hours = String(hours).padStart(2, 0);
minutes = String(minutes).padStart(2, 0);
seconds = String(seconds).padStart(2, 0);
milliseconds = String(milliseconds).padStart(2, 0);

    display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;

}
*/



const apiKey = "a34e42dc6e9885507e6035e7473517be";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");


/*
async function checkWeather(city) {
   const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();

    console.log(data); 

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";

    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";

    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    

}
searchBtn.addEventListener("click", ()=>{ 
    checkWeather(searchBox.value);

})

*/


document=addEventListener(`DOMContentLoaded`, function() {

    const registerContainer = document.getElementById(`register-container`);
    const loginContainer = document.getElementById(`login-container`);
    const finalContainer = document.getElementById(`final-container`);
    const nextToLogin = document.getElementById(`next-to-login`);
    const prevToRegister = document.getElementById(`prev-to-register`);
    const nextToFinal = document.getElementById(`next-to-final`);
    const preToLoginFinal = document.getElementById(`prev-to-login-final`);

    nextToLogin.addEventListener(`click`,function(){ 
    registerContainer.style.display = "none";
    loginContainer.style.display = `block`;
});
prevToRegister.addEventListener(`click`,function(){ 
    loginContainer.style.display = "none";
    registerContainer.style.display = "block";

});
nextToFinal.addEventListener(`click`, function(){ 
    loginContainer.style.display = "none";
    finalContainer.style.display = "block";
});
preToLoginFinal.addEventListener(`click` , function(){ 
    finalContainer.style.display = "none";
    loginContainer.style.display = "block";
});

});

