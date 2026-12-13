"use strict"

// Кнопка "Почати нру"
let start = document.getElementById("start");
// Получаем стартовый экран с меню
let menu = document.getElementById("menu");
// получаем игровое поле для ее отображения и скрытия 
let game = document.getElementById("game");

// по клику скрываем меню и показываем игровое поле
// Сообщаем  level.js что пора загрузить первый уровень
// Паша подписывает свою функцию открытия уровня на объект gameStarted
start.addEventListener("click", function() {
    menu.style.display = "none";
    game.style.display = "block";
    gameStarted.broadcast();
})

// Кнопка "Сохранить и выйти"
let save = document.getElementById("exitGame");
// Кнопка "Вернуться в игру"
let resume = document.getElementById("resume");

//  Создаем пустую переменную здесь чтобы впоследствии к ней могли обратится 2 кнопки
// "Cохранить и выйти" и "Вернуться в игру"
let saveDate;

save.addEventListener("click", function() {
// Пустой объект для данных, которые запишут функции из level.js и battle.js
// level.js запишет на каком уровне игрок а battle.js сколько здоровья осталось у игрока и врага
   saveDate = {};
// Вызываем подписанные функции из level.js и battle.js запрашиваем данные о текущем уровне и здоровье игрока и врага
    saveGame.broadcast(saveDate);
})

// При нажатии "Вернуться в игру" передаем подписанным функциям то что сохранили 
// Здоровье игрока, здоровье вранга и уровень игры
resume.addEventListener("click", function() {
    returnGame.broadcast(saveDate);
})

// Сюда подписывается функция атаки - Макс
// attack.subscribe(имя функции атаки)
let enemy = document.querySelector("#enemy img");
enemy.addEventListener("click", function(){
    attack.broadcast();
})

// Сюда подписываетсяфункция защиты - Макс
//shield.subscribe(имя функции зыщиты)
document.addEventListener("keydown", function(event) {
    if(event.key === " ") {
        event.preventDefault();
        shield.broadcast();
    }
})




