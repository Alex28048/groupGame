"use strict"

// Кнопка "Почати гру"
let start = document.getElementById("start");
// Стартовий екран з меню
let menu = document.getElementById("menu");
// Ігрове поле
let game = document.getElementById("game");

let victory = document.getElementById("victory");

let loose = document.getElementById("loose");

// Меню в CSS має display: flex, тому повертаємо саме flex, а не block
function showMenu() {
    game.style.display = "none";
    menu.style.display = "flex";
}

function showGame() {
    menu.style.display = "none";
    game.style.display = "block";
}

// По кліку ховаємо меню, показуємо поле і повідомляємо level.js,
// що пора завантажити перший рівень
start.addEventListener("click", function () {
    showGame();
    gameStarted.broadcast();
});

// Кнопка "Зберегти й вийти"
let save = document.getElementById("exitGame");
// Кнопка "Повернутися до гри"
let resume = document.getElementById("resume");

let saveDate;

save.addEventListener("click", function () {
    let saveDate = {};
// level.js і battle.js дописують свої дані
    saveGame.broadcast(saveDate);
    //Зберігаємо зібрані дані в localStoreage за допомогою масива
    let saveKeys = Object.keys(saveDate);
    for(let i = 0; i < saveKeys.length; i += 1) {
        let key = saveKeys[i];
        localStorage.setItem(key, saveDate[key]);
    }
// виходимо в меню
    showMenu();                     
});

resume.addEventListener("click", function () {
    let saveDate = {};
    for(let i = 0; i < localStorage.length; i += 1) {
        let key = localStorage.key(i);
    
        let resumeData = localStorage.getItem(key);
        saveDate[key] = resumeData;
    }
    console.log(saveDate);
    // збереження ще немає 
    if (!saveDate) return;          
    showGame();
    console.log(saveDate);
    returnGame.broadcast(saveDate);
});

// Клік по ворогу = атака (слухає battle.js)
let enemy = document.querySelector("#enemy img");
enemy.addEventListener("click", function () {
    attack.broadcast();
});

// Щит: пробіл натиснуто — true, відпущено — false
document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        event.preventDefault();             // не прокручуємо сторінку
        if (!event.repeat) shield.broadcast(true);
    }
});

document.addEventListener("keyup", function (event) {
    if (event.code === "Space") {
        event.preventDefault();             // щоб пробіл не "клікав" по кнопці у фокусі
        shield.broadcast(false);
    }
});

// Гравець програв: стираємо збереження і повертаємо в меню
gameLost.subscribe(function () {
    saveDate = undefined;
    loose.style.display = "block";
    setTimeout(function() {
    loose.style.display = "none";
    showMenu();
    }, 3000);
    
});

// Гравець переміг павука: те саме
gameWon.subscribe(function () {
    console.log("Перемога");
    saveDate = undefined;
    victory.style.display = "block";
    setTimeout(function() {
    victory.style.display = "none";
    showMenu();
    }, 3000);
    
});
