document.addEventListener('DOMContentLoaded', () => {
    // Referências aos elementos do DOM
    const startScreen = document.getElementById('start-screen');
    const gameScreen = document.getElementById('game-screen');
    const endScreen = document.getElementById('end-screen');
    const startButton = document.getElementById('start-button');
    const restartButton = document.getElementById('restart-button');
    const scoreDisplay = document.getElementById('score');
    const timerDisplay = document.getElementById('timer');
    const finalScoreDisplay = document.getElementById('final-score');
    const asteroidsArea = document.getElementById('asteroids-area');

    // Variáveis do Jogo
    let score = 0;
    const GAME_DURATION = 30; // 30 segundos
    let timeLeft = GAME_DURATION;
    let gameInterval; // Para o timer principal
    let spawnInterval; // Para a criação de asteroides
    let isGameRunning = false;

    // --- Funções de Controle de Tela ---

    function showScreen(screen) {
        // Esconde todas as telas
        document.querySelectorAll('.game-screen').forEach(s => s.classList.remove('active'));
        // Mostra a tela desejada
        screen.classList.add('active');
    }

    // --- Lógica do Jogo ---

    function startGame() {
        // 1. Resetar variáveis
        score = 0;
        timeLeft = GAME_DURATION;
        isGameRunning = true;

        // 2. Limpar a área de asteroides de jogos anteriores
        asteroidsArea.innerHTML = '';
        
        // 3. Atualizar displays
        scoreDisplay.textContent = `Pontos: ${score}`;
        timerDisplay.textContent = `Tempo: ${timeLeft}s`;

        // 4. Mostrar a tela do jogo
        showScreen(gameScreen);

        // 5. Iniciar o Timer e a Criação de Asteroides
        startTimer();
        startSpawning();
    }

    function endGame() {
        isGameRunning = false;

        // 1. Parar Timers
        clearInterval(gameInterval);
        clearInterval(spawnInterval);

        // 2. Mostrar o resultado
        finalScoreDisplay.textContent = score;

        // 3. Remover asteroides restantes (opcional)
        // Os asteroides serão removidos automaticamente quando a tela de fim de jogo for exibida,
        // mas é bom garantir que o listener de clique não cause problemas.

        // 4. Mostrar a tela de fim de jogo
        showScreen(endScreen);
    }

    function startTimer() {
        gameInterval = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = `Tempo: ${timeLeft}s`;

            if (timeLeft <= 0) {
                endGame();
            }
        }, 1000); // Atualiza a cada 1 segundo
    }

    function createAsteroid() {
        if (!isGameRunning) return;

        const asteroid = document.createElement('div');
        asteroid.classList.add('asteroid');
        
        // 1. Posicionamento aleatório
        const x = Math.random() * (asteroidsArea.offsetWidth - 50); // -50 para não sair da tela
        const y = Math.random() * (asteroidsArea.offsetHeight - 50);

        asteroid.style.left = `${x}px`;
        asteroid.style.top = `${y}px`;

        // 2. Adicionar o evento de clique
        asteroid.addEventListener('click', destroyAsteroid);

        // 3. Adicionar à tela
        asteroidsArea.appendChild(asteroid);

        // 4. Define um tempo para o asteroide "desaparecer" sozinho se não for clicado
        setTimeout(() => {
            if (asteroid.parentElement) {
                asteroid.remove();
            }
        }, 3000); // Asteroide dura 3 segundos (para manter a tela limpa)
    }

    function startSpawning() {
        // Cria um asteroide a cada 500ms
        spawnInterval = setInterval(createAsteroid, 500); 
    }

    function destroyAsteroid(event) {
        if (!isGameRunning) return;

        const clickedAsteroid = event.target;
        
        // 1. Aumentar a pontuação
        score++;
        scoreDisplay.textContent = `Pontos: ${score}`;

        // 2. Adicionar classe para efeito de desaparecimento e remover após o efeito
        clickedAsteroid.classList.add('destroyed');
        
        // 3. Remover o asteroide do DOM (elemento pai)
        setTimeout(() => {
            clickedAsteroid.remove();
        }, 200); // Remove após 200ms (tempo do transition em CSS)
    }

    // --- Inicialização e Listeners de Evento ---

    // Listener do botão de Start
    startButton.addEventListener('click', startGame);

    // Listener do botão de Restart
    restartButton.addEventListener('click', () => {
        // Volta para a tela de jogo, resetando tudo
        startGame();
    });

    // Inicia na tela de Start
    showScreen(startScreen);
});