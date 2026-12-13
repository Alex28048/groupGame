"use strict";

const levels = [
    {
        name: "Берег",
        enemyName: "Краб",
        enemyImg: "img/crab.gif",
        background: "img/level1.webp",
        enemyMaxHealth: 100,
        enemyDamage: 15,
        attackInterval: 2500
    },
    {
        name: "Пещера",
        enemyName: "Летучая мышь",
        enemyImg: "img/bat.gif",
        background: "img/cave.png",
        enemyMaxHealth: 150,
        enemyDamage: 20,
        attackInterval: 2000
    },
    {
        name: "Маяк",
        enemyName: "Паук",
        enemyImg: "img/spider.gif",
        background: "img/storm-lighthouse.webp",
        enemyMaxHealth: 200,
        enemyDamage: 25,
        attackInterval: 1500
    }
];

const gameContainer = document.getElementById("game");
const enemyImage = document.querySelector("#enemy img");

// Запоминаем, какой уровень открыт. 0 — берег, 1 — пещера, 2 — маяк.
let currentLevelIndex = 0;

// Показываем фон уровня и картинку врага.
function showLevel(level) {
    gameContainer.style.backgroundImage = `url("${level.background}")`;
    enemyImage.src = level.enemyImg;
    enemyImage.alt = level.enemyName;
}

// Открываем уровень и передаём Максу данные врага для нового боя.
function loadLevel(index) {
    currentLevelIndex = index;
    const level = levels[index];

    showLevel(level);
    levelStarted.broadcast(level);
}

// Саша сообщает, что игрок нажал «Почати гру». Открываем берег.
gameStarted.subscribe(function () {
    loadLevel(0);
});

// Макс сообщает, что враг побеждён. Переходим дальше.
enemyDefeated.subscribe(function () {
    const nextLevelIndex = currentLevelIndex + 1;

    // Если победили врага на последнем уровне, сообщаем о победе в игре.
    if (nextLevelIndex === levels.length) {
        gameWon.broadcast();
        return;
    }

    loadLevel(nextLevelIndex);
});

// При нажатии «Зберегти й вийти» записываем в общий объект,
// на каком уровне остановился игрок.
saveGame.subscribe(function (saveDate) {
    saveDate.levelIndex = currentLevelIndex;
});

// При нажатии «Повернутися до гри» снова показываем сохранённый уровень.
// У игрока и врага остаётся то здоровье, с которым они вышли из боя.
returnGame.subscribe(function (saveDate) {
    if (!saveDate || !levels[saveDate.levelIndex]) {
        return;
    }

    currentLevelIndex = saveDate.levelIndex;
    showLevel(levels[currentLevelIndex]);
});