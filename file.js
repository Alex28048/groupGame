"use strict"

let start = document.getElementById("start");
let menu = document.getElementById("menu");
let game = document.getElementById("game");

function showMenu() {
    game.style.display = "none";
    menu.style.display = "flex";
}

function showGame() {
    menu.style.display = "none";
    game.style.display = "block";
}

start.addEventListener("click", function () {
    showGame();
    gameStarted.broadcast();
});

let save = document.getElementById("exitGame");
let resume = document.getElementById("resume");

let saveDate;

save.addEventListener("click", function () {
    saveDate = {};
    saveGame.broadcast(saveDate);   
    showMenu();                     
});

resume.addEventListener("click", function () {
    if (!saveDate) return;          
    showGame();
    returnGame.broadcast(saveDate);
});

let enemy = document.querySelector("#enemy img");
enemy.addEventListener("click", function () {
    attack.broadcast();
});

document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        event.preventDefault();             
        if (!event.repeat) shield.broadcast(true);
    }
});

document.addEventListener("keyup", function (event) {
    if (event.code === "Space") {
        event.preventDefault();             
        shield.broadcast(false);
    }
});

gameLost.subscribe(function () {
    saveDate = undefined;
    alert("Ти програв!");
    showMenu();
});

gameWon.subscribe(function () {
    saveDate = undefined;
    alert("Перемога!");
    showMenu();
});
