"use strict";

function Observer() {
    this.observers = [];

    this.subscribe = function (callback) {
        this.observers.push(callback);
    };

    this.unsubscribe = function (observer) {
        this.observers = this.observers.filter(function (obs) {
            return obs !== observer;
        });
    };

    this.broadcast = function (data) {
        this.observers.forEach(function (callback) {
            callback(data);
        });
    };
}

//file.js сообщает об атаке через broadcast 
// battle.js  подписывает функцию атаки через subscribe
let attack = new Observer();

// file.js сообщает о защите через broadcast
// battle.js  подписывает функцию зашиты через subscribe
let shield = new Observer();

// level.js  сообщает о начале уровня и передает объект уровня через  broadcast
// battle.js  подписывает функцию начала боя 
let levelStarted = new Observer();

// file.js  сообщает о начале игры через broadcast
// level.js  подписывает функцию открытия первого уровня
let gameStarted = new Observer();

//Поражение игрока
// battle.js  сообщает о поражении через  broadcast
// file.js  подписывает функцию экрана проигрыша
let gameLost = new Observer();

// Игрок нажал "Сохранить и выйти"
// Через saveGame.subscribe level.js  записывает на каком уровне игрок
// battle.js через  saveGame.subscribe записывает текущее здоровье игрока и врага
// subsdcribe  заранее подписывает функцию а записывает данные при клике(вызов broadcast)
let saveGame = new Observer();

// По нажатию "Вернуться в игру" file.js  вызывает returnGame(broadcast)
// Макс через returnGame.subscribe подписывает функцию которая снова запускает таймер атак врага
let returnGame = new Observer();