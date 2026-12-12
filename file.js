"use strict"

let start = document.getElementById("start");
let menuGame = document.getElementById("menu");
let levelOne = document.getElementById("game");

start.addEventListener("click", function() {
    menuGame.style.display = "none";
    levelOne.style.display = "block";
    startCrabAttacks();
});


function gameOver() {
    stopCrabAttacks();
    gameLost.broadcast();   // твій Observer для поразки
}

document.getElementById('exitGame').addEventListener('click', function () {
    stopCrabAttacks();
    levelOne.style.display = "none";
    menuGame.style.display = "flex";
});



function gameOver() {
    stopCrabAttacks();
    gameLost.broadcast();
}

gameLost.subscribe(function () {
    gameScreen.style.display = 'none';
    menuScreen.style.display = 'flex';

    state.crabHp = 100;
    state.playerHp = 100;
    updateCrabHealth();
    updatePlayerHealth();
    enemy.style.display = 'block';
});

start.addEventListener("click", function() {
    menuGame.style.display = "none";
    levelOne.style.display = "block";
    startCrabAttacks();
});