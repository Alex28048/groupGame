"use strict"

// Кнопка "Почати гру"
let start = document.getElementById("start");
// Стартовий екран з меню
let menu = document.getElementById("menu");
// Ігрове поле
let game = document.getElementById("game");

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

// Тут лежить збереження (рівень, здоров'я гравця і ворога)
let saveDate;

save.addEventListener("click", function () {
    saveDate = {};
    saveGame.broadcast(saveDate);   // level.js і battle.js дописують свої дані
    showMenu();                     // виходимо в меню
});

resume.addEventListener("click", function () {
    if (!saveDate) return;          // збереження ще немає
    showGame();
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
    alert("Ти програв!");
    showMenu();
});

// Гравець переміг павука: те саме
gameWon.subscribe(function () {
    saveDate = undefined;
    alert("Перемога!");
    showMenu();
});
