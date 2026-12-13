"use strict"

// ---------- Елементи ----------
// Назви змінних НЕ "attack" і НЕ "shield": ці імена вже зайняті в observer.js
const standImg  = document.getElementById('stand');
const attackImg = document.getElementById('attack');
const defendImg = document.getElementById('defend');

const enemyHealthBar  = document.querySelector('.crabHealth');
const playerHealthBar = document.querySelector('.playerHealth');

// ---------- Налаштування та стан ----------
const playerDamage = 10;       // скільки шкоди завдає гравець
const attackAnimTime = 500;    // скільки мс показується картинка удару

const state = {
    playerHp: 100,
    enemyHp: 100,
    enemyMaxHp: 100,
    enemyDamage: 15,
    enemyAttackInterval: 2500
};

let attacking = false;   // триває анімація удару
let shielding = false;   // щит піднятий
let enemyTimer = null;   // id інтервалу атак ворога

// ---------- Відображення ----------

// Показуємо одну з трьох поз гравця
function showPose() {
    standImg.style.display  = 'none';
    attackImg.style.display = 'none';
    defendImg.style.display = 'none';

    if (attacking)      attackImg.style.display = 'block';
    else if (shielding) defendImg.style.display = 'block';
    else                standImg.style.display  = 'block';
}

function updateEnemyHealth() {
    enemyHealthBar.style.width = (state.enemyHp / state.enemyMaxHp * 100) + '%';
}

function updatePlayerHealth() {
    playerHealthBar.style.width = (state.playerHp * 1.5) + 'px'; // 100 HP = 150px
}

// ---------- Атака гравця ----------
// file.js викликає attack.broadcast() при кліку по ворогу
attack.subscribe(function () {
    if (attacking) return;                               // поки триває удар — ігноруємо
    if (state.enemyHp === 0 || state.playerHp === 0) return;

    attacking = true;
    state.enemyHp = Math.max(0, state.enemyHp - playerDamage);
    updateEnemyHealth();
    showPose();

    setTimeout(function () {
        attacking = false;
        showPose();
    }, attackAnimTime);

    if (state.enemyHp === 0) {
        stopEnemyAttacks();
        enemyDefeated.broadcast();   // level.js відкриє наступний рівень або gameWon
    }
});

// ---------- Щит ----------
// file.js: shield.broadcast(true) — пробіл натиснуто, shield.broadcast(false) — відпущено
shield.subscribe(function (isUp) {
    shielding = isUp;
    showPose();
});

// ---------- Атака ворога ----------
function enemyAttack() {
    if (shielding) return;   // щит піднятий — шкоди немає

    state.playerHp = Math.max(0, state.playerHp - state.enemyDamage);
    updatePlayerHealth();

    if (state.playerHp === 0) {
        gameOver();
    }
}

function startEnemyAttacks() {
    stopEnemyAttacks();      // щоб не було двох таймерів
    enemyTimer = setInterval(enemyAttack, state.enemyAttackInterval);
}

function stopEnemyAttacks() {
    clearInterval(enemyTimer);
    enemyTimer = null;
}

function gameOver() {
    stopEnemyAttacks();
    gameLost.broadcast();    // file.js поверне гравця в меню
}

// ---------- Рівні ----------

// Беремо характеристики ворога з об'єкта рівня (див. levels у level.js)
function applyLevelStats(level) {
    state.enemyMaxHp = level.enemyMaxHealth;
    state.enemyDamage = level.enemyDamage;
    state.enemyAttackInterval = level.attackInterval;
}

// level.js повідомляє про початок рівня і передає об'єкт рівня
levelStarted.subscribe(function (level) {
    // Перший рівень = нова гра, тому відновлюємо здоров'я гравця
    if (level === levels[0]) {
        state.playerHp = 100;
    }

    applyLevelStats(level);
    state.enemyHp = state.enemyMaxHp;

    attacking = false;
    shielding = false;

    updateEnemyHealth();
    updatePlayerHealth();
    showPose();
    startEnemyAttacks();
});

// ---------- Збереження / повернення ----------

// "Зберегти й вийти": дописуємо своє в об'єкт, який створив file.js
saveGame.subscribe(function (saveDate) {
    saveDate.playerHp = state.playerHp;
    saveDate.enemyHp = state.enemyHp;
    stopEnemyAttacks();      // у меню ворог не повинен бити
});

// "Повернутися до гри": відновлюємо здоров'я і запускаємо таймер ворога
returnGame.subscribe(function (saveDate) {
    if (!saveDate || !levels[saveDate.levelIndex]) return;

    applyLevelStats(levels[saveDate.levelIndex]);
    state.playerHp = saveDate.playerHp;
    state.enemyHp = saveDate.enemyHp;

    attacking = false;
    shielding = false;

    updateEnemyHealth();
    updatePlayerHealth();
    showPose();
    startEnemyAttacks();
});
