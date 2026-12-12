"use strict"

const stand = document.getElementById('stand');
const attack = document.getElementById('attack');
const defend = document.getElementById('defend');
const enemy = document.getElementById('enemy');
const crabHealth = document.querySelector('.crabHealth');
const playerHealth = document.querySelector('.playerHealth');
const menuScreen = document.getElementById('menu');
const gameScreen = document.getElementById('game');
const damage = 10;
const state = { crabHp: 100, playerHp: 100 };


stand.style.display = "block";
attack.style.display = "none";
defend.style.display = "none";

let attacking = false;
const crabDamage = 15;          // скільки шкоди завдає краб
const crabAttackDelay = 2500;   // раз на скільки мс краб атакує
let shielding = false;          // чи піднятий щит зараз
let crabTimer = null;           // id інтервалу атаки краба

enemy.addEventListener('click', function () {
    attackEvent.broadcast();          // повідомляємо про атаку
});

function updatePlayerHealth() {
    playerHealth.style.width = (state.playerHp * 1.5) + 'px'; // 100 HP = 150px
}

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.repeat) {
    e.preventDefault();      // щоб пробіл не прокручував сторінку
    shieldEvent.broadcast(true);  // щит піднято
  }  
});


document.addEventListener('keyup', function (e) {
    if (e.code === 'Space') shieldEvent.broadcast(false);
});


attackEvent.subscribe(function () {
    if (attacking) return;            // ігноруємо клік, поки триває удар
    attacking = true;

    state.crabHp = Math.max(0, state.crabHp - damage);
    updateCrabHealth();

    if (state.crabHp === 0) {
        // тут перемога: наприклад, сховати краба чи показати наступний рівень
        enemy.style.display = 'none';
        stopCrabAttacks();
    }

    stand.style.display  = 'none';
    defend.style.display = 'none';
    attack.style.display = 'block';

    setTimeout(function () {
        attack.style.display = 'none';
        stand.style.display  = shielding ? 'none'  : 'block';
        defend.style.display = shielding ? 'block' : 'none'; 
        attacking = false;
    }, 500);
});

updateCrabHealth();
updatePlayerHealth();

shieldEvent.subscribe(function (isUp) {
    shielding = isUp;
    if (attacking) return;
    stand.style.display  = isUp ? 'none'  : 'block';
    defend.style.display = isUp ? 'block' : 'none';
});

// Зменшую здоров'я краба

function updateCrabHealth() {
    crabHealth.style.width = state.crabHp + '%';
}


//Атака краба
function crabAttack() {
    // щит піднятий — шкоди немає
    if (shielding) return;

    state.playerHp = Math.max(0, state.playerHp - crabDamage);
    updatePlayerHealth();

    if (state.playerHp === 0) {
        gameOver();
    }
}

function startCrabAttacks() {
    stopCrabAttacks();                       // щоб не було двох таймерів
    crabTimer = setInterval(crabAttack, crabAttackDelay);
}

function stopCrabAttacks() {
    clearInterval(crabTimer);
    crabTimer = null;
}

