// --- CONFIGURAÇÃO DOS NÍVEIS (Necessário para o progresso) ---
const levels = ['soma', 'subtracao', 'multiplicacao', 'divisao'];

// --- VARIÁVEIS DO JOGO ---
let currentQuestionIndex = 0;
let score = 0;
const totalQuestions = 4;
let correctAnswer = 0;
let currentLevelName = '';

// --- INICIA A ATIVIDADE ASSIM QUE A PÁGINA CARREGA ---
document.addEventListener('DOMContentLoaded', () => {
    initActivity();
});

function initActivity() {
    // Pega qual nível o usuário escolheu pela URL (ex: ?level=soma)
    const urlParams = new URLSearchParams(window.location.search);
    currentLevelName = urlParams.get('level') || 'soma';
    generateQuestion();
}

function generateQuestion() {
    document.getElementById('current-question').innerText = currentQuestionIndex + 1;
    
    let num1, num2, symbol;

    if (currentLevelName === 'soma') {
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        symbol = '+';
        correctAnswer = num1 + num2;
    } else if (currentLevelName === 'subtracao') {
        num1 = Math.floor(Math.random() * 10) + 5; 
        num2 = Math.floor(Math.random() * num1) + 1;
        symbol = '-';
        correctAnswer = num1 - num2;
    } else if (currentLevelName === 'multiplicacao') {
        num1 = Math.floor(Math.random() * 5) + 1; 
        num2 = Math.floor(Math.random() * 5) + 1;
        symbol = 'x';
        correctAnswer = num1 * num2;
    } else if (currentLevelName === 'divisao') {
        correctAnswer = Math.floor(Math.random() * 5) + 1;
        num2 = Math.floor(Math.random() * 5) + 1;
        num1 = num2 * correctAnswer; // Garante que a divisão sempre dê um número inteiro!
        symbol = '÷';
    }

    document.getElementById('math-problem').innerText = `${num1} ${symbol} ${num2} = ?`;
    generateOptions(correctAnswer);
}

function generateOptions(correct) {
    const container = document.getElementById('options-container');
    container.innerHTML = ''; // Limpa as opções anteriores

    let options = [correct];
    
    // Gera 3 respostas erradas para confundir
    while (options.length < 4) {
        let wrongAnswer = correct + Math.floor(Math.random() * 5) - 2; 
        if (wrongAnswer !== correct && !options.includes(wrongAnswer) && wrongAnswer >= 0) {
            options.push(wrongAnswer);
        }
    }

    // Embaralha as opções
    options.sort(() => Math.random() - 0.5);

    // Cria os botões na tela
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn'; // Seus botões lindões via CSS
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt);
        container.appendChild(btn);
    });
}

function checkAnswer(selected) {
    // Se acertou, ganha ponto
    if (selected === correctAnswer) {
        score++;
    }

    currentQuestionIndex++;

    // Vai para a próxima pergunta ou mostra o resultado final
    if (currentQuestionIndex < totalQuestions) {
        generateQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    // Esconde a área de jogo e mostra o resultado
    document.getElementById('game-area').classList.add('hidden');
    document.querySelector('.game-header').classList.add('hidden');
    document.getElementById('result-area').classList.remove('hidden');

    const percentage = (score / totalQuestions) * 100;
    const resultMsg = document.getElementById('result-message');
    const resultScore = document.getElementById('result-score');
    const btnRetry = document.getElementById('btn-retry');

    resultScore.innerText = `Você acertou ${score} de ${totalQuestions} (${percentage}%)`;

    // Regra de Aprovação (acertar pelo menos 50%)
    if (percentage >= 50) {
        resultMsg.innerText = "🎉 Parabéns! Você passou! 🎉";
        resultMsg.style.color = "var(--orange)";
        
        let levelIndex = levels.indexOf(currentLevelName);
        let progressoAtual = parseInt(localStorage.getItem('mathProgress')) || 0;
        
        // Desbloqueia a próxima fase na Home, se for a fase mais avançada dele
        if (levelIndex === progressoAtual) {
            localStorage.setItem('mathProgress', progressoAtual + 1);
        }
    } else {
        resultMsg.innerText = "😕 Quase lá! Estude mais um pouquinho.";
        resultMsg.style.color = "#E74C3C"; 
        btnRetry.classList.remove('hidden'); // Mostra botão de tentar de novo
    }
}