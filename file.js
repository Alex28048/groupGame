"use strict"

let start = document.getElementById("start");
let menuGame = document.getElementById("menu");
let levelOne = document.getElementById("game");

start.addEventListener("click", function() {
    menuGame.style.display = "none";
    levelOne.style.display = "block";
});
