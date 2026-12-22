"use strict"; 
function setupAudio() {
    // Мапа шляхів до аудіофайлів у папці audio/ під події гри
    const sounds = {
        bgm: "audio/bg-lighthouse.mp3",               // Фонова музика
        attack: "audio/player-attack.wav",            // Звук удару гравця
        shield: "audio/shield-block.wav",             // Звук блоку щитом
        enemyDefeated: "audio/enemy-defeated.wav",    // Звук перемоги над ворогом
        gameWon: "audio/game-won.wav",                // Фінальний звук перемоги
        gameLost: "audio/game-lost.wav"               // Звук поразки
    };

    // Окремий плеєр для фонової музики: зациклюємо та робимо тихішим за SFX
    const bgMusic = new Audio(sounds.bgm);
    bgMusic.loop = true;
    bgMusic.volume = 0.25;

    // Зберігає попередній стан щита, щоб звук блоку не дублювався при повторних подіях
    let lastShieldState = false;

    // Програє короткий ефект: створює новий Audio, щоб швидкі кліки не обрізали попередній звук
    function playSound(path, volume = 0.7) {
        const audio = new Audio(path);
        audio.volume = volume;
        audio.currentTime = 0; // Зайве для нового екземпляра, але явно фіксує початок
        audio.play().catch(function () {}); // Ігнорує помилку автозапуску до першого кліку
    }

    // Старт гри: перезапускаємо BGM з початку
    if (typeof gameStarted !== "undefined") {
        gameStarted.subscribe(function () {
            bgMusic.currentTime = 0;
            bgMusic.play().catch(function () {});
        });
    }

    // Повернення в гру: продовжуємо BGM з поточної позиції
    if (typeof returnGame !== "undefined") {
        returnGame.subscribe(function () {
            bgMusic.play().catch(function () {});
        });
    }

    // Збереження гри: ставимо BGM на паузу
    if (typeof saveGame !== "undefined") {
        saveGame.subscribe(function () {
            bgMusic.pause();
        });
    }

    // Атака гравця: відтворюємо звук удару
    if (typeof attack !== "undefined") {
        attack.subscribe(function () {
            playSound(sounds.attack, 0.75);
        });
    }

    // Щит: звук грає лише при переході з опущеного стану (false) у піднятий (true)
    if (typeof shield !== "undefined") {
        shield.subscribe(function (isUp) {
            if (isUp && !lastShieldState) {
                playSound(sounds.shield, 0.65);
            }
            lastShieldState = Boolean(isUp);
        });
    }

    // Перемога над ворогом: короткий сигнал/фанфара
    if (typeof enemyDefeated !== "undefined") {
        enemyDefeated.subscribe(function () {
            playSound(sounds.enemyDefeated, 0.7);
        });
    }

    // Перемога у всій грі: глушимо фон і вмикаємо фінальний звук
    if (typeof gameWon !== "undefined") {
        gameWon.subscribe(function () {
            bgMusic.pause();
            playSound(sounds.gameWon, 0.8);
        });
    }

    // Поразка: глушимо фон і вмикаємо звук програшу
    if (typeof gameLost !== "undefined") {
        gameLost.subscribe(function () {
            bgMusic.pause();
            playSound(sounds.gameLost, 0.8);
        });
    }
}


setupAudio();
