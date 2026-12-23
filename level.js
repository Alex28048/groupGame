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
        name: "Печера",
        enemyName: "Кажан",
        enemyImg: "img/bat.gif",
        background: "img/cave.png",
        enemyMaxHealth: 150,
        enemyDamage: 20,
        attackInterval: 2000
    },
    {
        name: "Маяк",
        enemyName: "Павук",
        enemyImg: "img/spider.gif",
        background: "img/storm-lighthouse.webp",
        enemyMaxHealth: 200,
        enemyDamage: 25,
        attackInterval: 1500
    }
];


const gameContainer = document.getElementById("game");
const enemyImage = document.querySelector("#enemy img");

// Запам'ятовуємо, який рівень відкрито: 0 — берег, 1 — печера, 2 — маяк.
let currentLevelIndex = 0;

// Показуємо фон рівня та картинку ворога.
function showLevel(level) {
    gameContainer.style.backgroundImage = `url("${level.background}")`;
    enemyImage.src = level.enemyImg;
    enemyImage.alt = level.enemyName;
}

// Відкриваємо рівень і передаємо бою дані ворога для нового раунду.
function loadLevel(index) {
    currentLevelIndex = index;
    const level = levels[index];

    showLevel(level);
    levelStarted.broadcast(level);
}

// Саша повідомляє, що гравець натиснув «Почати гру» — відкриваємо берег.
gameStarted.subscribe(function () {
    loadLevel(0);
});

// Макс повідомляє, що ворога переможено — переходимо далі.
enemyDefeated.subscribe(function () {
    const nextLevelIndex = currentLevelIndex + 1;

    // Якщо перемогли ворога на останньому рівні, сповіщаємо про перемогу в грі.
    if (nextLevelIndex === levels.length) {
        gameWon.broadcast();
        return;
    }

    loadLevel(nextLevelIndex);
});

// При натисканні «Зберегти й вийти» записуємо у спільний об'єкт поточний індекс рівня.
saveGame.subscribe(function (saveDate) {
    saveDate.levelIndex = currentLevelIndex;
});

// При натисканні «Повернутися до гри» відновлюємо збережений рівень як число.
// Здоров'я гравця та ворога залишається таким, з яким вийшли з бою.
returnGame.subscribe(function (saveDate) {
    const restoredIndex = Number(saveDate && saveDate.levelIndex);

    if (!saveDate || Number.isNaN(restoredIndex) || !levels[restoredIndex]) {
        return;
    }

    currentLevelIndex = restoredIndex;
    showLevel(levels[currentLevelIndex]);
});
