"use strict"


const standImg  = document.getElementById('stand');
const attackImg = document.getElementById('attack');
const defendImg = document.getElementById('defend');

const enemyHealthBar  = document.querySelector('.crabHealth');
const playerHealthBar = document.querySelector('.playerHealth');


const playerDamage = 10;       
const attackAnimTime = 500;    

const state = {
    playerHp: 100,
    enemyHp: 100,
    enemyMaxHp: 100,
    enemyDamage: 15,
    enemyAttackInterval: 2500
};

let attacking = false;   
let shielding = false;   
let enemyTimer = null;   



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
    playerHealthBar.style.width = (state.playerHp * 1.5) + 'px'; 
}

attack.subscribe(function () {
    if (attacking) return;               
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
        enemyDefeated.broadcast();   
    }
});


shield.subscribe(function (isUp) {
    shielding = isUp;
    showPose();
});


function enemyAttack() {
    if (shielding) return;  

    state.playerHp = Math.max(0, state.playerHp - state.enemyDamage);
    updatePlayerHealth();

    if (state.playerHp === 0) {
        gameOver();
    }
}

function startEnemyAttacks() {
    stopEnemyAttacks();      
    enemyTimer = setInterval(enemyAttack, state.enemyAttackInterval);
}

function stopEnemyAttacks() {
    clearInterval(enemyTimer);
    enemyTimer = null;
}

function gameOver() {
    stopEnemyAttacks();
    gameLost.broadcast();    
}

function applyLevelStats(level) {
    state.enemyMaxHp = level.enemyMaxHealth;
    state.enemyDamage = level.enemyDamage;
    state.enemyAttackInterval = level.attackInterval;
}


levelStarted.subscribe(function (level) {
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



saveGame.subscribe(function (saveDate) {
    saveDate.playerHp = state.playerHp;
    saveDate.enemyHp = state.enemyHp;
    stopEnemyAttacks();      
});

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
