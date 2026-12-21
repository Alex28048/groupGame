"use strict"


const standImg  = document.getElementById('stand');
const attackImg = document.getElementById('attack');
const defendImg = document.getElementById('defend');

const enemyHealthBar  = document.querySelector('.crabHealth');
const playerHealthBar = document.querySelector('.playerHealth');
const enemyBox = document.getElementById('enemy');


const playerDamage = 10;       
const attackAnimTime = 500;    

let playerHp = 100;
let enemyHp = 100;
let currentLevel

let attacking = false;   
let shielding = false;   
let enemyTimer = null;   



function showPose() {
    standImg.style.display  = 'none';
    attackImg.style.display = 'none';
    defendImg.style.display = 'none';

   if (attacking) {
        attackImg.style.display = 'block';
    } else if (shielding) {
        defendImg.style.display = 'block';
    } else {
        standImg.style.display = 'block';
    }
}

function updateEnemyHealth() {
    enemyHealthBar.style.width = (enemyHp / currentLevel.enemyMaxHealth * 100) + '%';
}

function updatePlayerHealth() {
    playerHealthBar.style.width = (playerHp * 1.5) + 'px'; 
}

attack.subscribe(function () {
    if (attacking) return;               
    if (enemyHp === 0 || playerHp === 0) return;

    attacking = true;
    enemyHp = Math.max(0, enemyHp - playerDamage);
    updateEnemyHealth();
    showPose();

    setTimeout(function () {
        attacking = false;
        showPose();
    }, attackAnimTime);

    if (enemyHp === 0) {
        clearInterval(enemyTimer);
        enemyDefeated.broadcast();   
    }
});


shield.subscribe(function (isUp) {
    shielding = isUp;
    showPose();
});


function enemyAttack() {
    if (shielding) return;  

    playerHp = Math.max(0, playerHp - currentLevel.enemyDamage);
    updatePlayerHealth();

    if (playerHp === 0) {
        clearInterval(enemyTimer);
        gameLost.broadcast();
    }
}

function startFight() {
    attacking = false;
    shielding = false;
 
    updateEnemyHealth();
    updatePlayerHealth();
    showPose();
 
    clearInterval(enemyTimer);   
    enemyTimer = setInterval(enemyAttack, currentLevel.attackInterval);
    const time = currentLevel.attackInterval;

    enemyBox.style.animation = 'none';
    enemyBox.offsetWidth;
    enemyBox.style.animation = `approach ${time}ms linear ${time / 2}ms infinite`;
}


levelStarted.subscribe(function (level) {
    if (level === levels[0]) {
        playerHp = 100;
    }

   currentLevel = level;
    enemyHp = level.enemyMaxHealth;
    startFight();
});



saveGame.subscribe(function (saveDate) {
    saveDate.playerHp = playerHp;
    saveDate.enemyHp = enemyHp;
    clearInterval(enemyTimer);     
});

returnGame.subscribe(function (saveDate) {
    if (!saveDate || !levels[saveDate.levelIndex]) return;
 
    currentLevel = levels[saveDate.levelIndex];
    playerHp = Number(saveDate.playerHp);
    enemyHp = Number(saveDate.enemyHp);
    startFight();
});