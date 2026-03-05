// --- DATABASE DE CONTEÚDO DIDÁTICO ---
const educationalContent = {
    soma: {
        title: "A Magia da Adição ➕",
        text: `A Adição é como uma festa onde todos se juntam! Quando somamos, estamos <strong>adicionando</strong> ou <strong>juntando</strong> quantidades. <br><br>
        Imagine que você tem 2 maçãs 🍎🍎 e ganha mais 3 🍎🍎🍎. Se você contar todas juntas, agora terá 5!`,
        example: "Exemplo: 2 + 3 = 5"
    },
    subtracao: {
        title: "O Mistério da Subtração ➖",
        text: `Subtrair é o contrário de somar. É quando algo vai embora ou a gente <strong>tira</strong> uma quantidade de outra.<br><br>
        Se você tinha 5 balões 🎈🎈🎈🎈🎈 e 2 estouraram 💥, quantos sobraram? Isso mesmo, sobraram 3!`,
        example: "Exemplo: 5 - 2 = 3"
    },
    multiplicacao: {
        title: "Super Saltos da Multiplicação ✖️",
        text: `A Multiplicação é uma forma rápida de somar o mesmo número várias vezes. <br><br>
        Se você tem 3 caixas e cada uma tem 2 chocolates 🍫🍫, em vez de fazer 2+2+2, você faz <strong>3 vezes 2</strong>!`,
        example: "Exemplo: 3 x 2 = 6"
    },
    divisao: {
        title: "A Festa da Divisão ➗",
        text: `Dividir é <strong>repartir</strong> em partes iguais. É como distribuir doces entre amigos para que ninguém fique triste!<br><br>
        Se você tem 6 balas 🍬 e quer dividir com um amigo (2 pessoas), cada um ganha 3 balas.`,
        example: "Exemplo: 6 ÷ 2 = 3"
    }
};

// --- LÓGICA DO SISTEMA ---
let currentLevel = "";
let questionsDone = 0;
const goal = 5; // Precisa acertar 5 para passar
let currentCorrectAnswer = 0;

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    currentLevel = params.get('level') || 'soma';
    loadLesson();
});

// 1. Carrega o texto educativo
function loadLesson() {
    const content = educationalContent[currentLevel];
    if (!content) return;

    document.getElementById('lesson-title').innerText = content.title;
    document.getElementById('lesson-content').innerHTML = `
        <p>${content.text}</p>
        <div class="example-box">
            Dica da Rellu: ${content.example}
        </div>
        <p style="font-size: 1rem; color: #666; margin-top: 20px;">Pronto para testar seus conhecimentos? Clique no botão abaixo!</p>
    `;
}

// 2. Troca a tela de texto pela tela de quiz
function startQuiz() {
    document.getElementById('lesson-area').classList.add('hidden');
    document.getElementById('quiz-area').classList.remove('hidden');
    generateQuestion();
}

// 3. Gera uma conta aleatória
function generateQuestion() {
    let n1, n2;
    const feedback = document.getElementById('quiz-feedback');
    const input = document.getElementById('quiz-answer');
    
    feedback.innerText = "";
    input.value = "";
    input.focus();

    document.getElementById('quiz-progress').innerText = `Acertos: ${questionsDone} de ${goal}`;

    if (currentLevel === 'soma') {
        n1 = Math.floor(Math.random() * 10) + 1;
        n2 = Math.floor(Math.random() * 10) + 1;
        currentCorrectAnswer = n1 + n2;
        document.getElementById('question-display').innerText = `${n1} + ${n2} = ?`;
    } 
    else if (currentLevel === 'subtracao') {
        n1 = Math.floor(Math.random() * 10) + 10;
        n2 = Math.floor(Math.random() * 10) + 1;
        currentCorrectAnswer = n1 - n2;
        document.getElementById('question-display').innerText = `${n1} - ${n2} = ?`;
    }
    else if (currentLevel === 'multiplicacao') {
        n1 = Math.floor(Math.random() * 5) + 1;
        n2 = Math.floor(Math.random() * 5) + 1;
        currentCorrectAnswer = n1 * n2;
        document.getElementById('question-display').innerText = `${n1} x ${n2} = ?`;
    }
    else if (currentLevel === 'divisao') {
        n2 = Math.floor(Math.random() * 4) + 1;
        currentCorrectAnswer = Math.floor(Math.random() * 5) + 1;
        n1 = n2 * currentCorrectAnswer;
        document.getElementById('question-display').innerText = `${n1} ÷ ${n2} = ?`;
    }
}

// 4. Verifica se a criança acertou
function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('quiz-answer').value);
    const feedback = document.getElementById('quiz-feedback');

    if (isNaN(userAnswer)) return;

    if (userAnswer === currentCorrectAnswer) {
        questionsDone++;
        feedback.style.color = "#2ecc71";
        feedback.innerText = "🌟 Excelente! Você acertou!";
        
        if (questionsDone >= goal) {
            finishLevel();
        } else {
            setTimeout(generateQuestion, 1200);
        }
    } else {
        feedback.style.color = "#e74c3c";
        feedback.innerText = "Quase lá! Tente contar de novo. 🤔";
    }
}

// 5. Salva progresso e volta
function finishLevel() {
    const progressMap = { 'soma': 1, 'subtracao': 2, 'multiplicacao': 3, 'divisao': 4 };
    let savedProgress = parseInt(localStorage.getItem('mathProgress')) || 0;
    
    if (progressMap[currentLevel] > savedProgress) {
        localStorage.setItem('mathProgress', progressMap[currentLevel]);
    }

    showCustomAlert(
        "Nível Concluído!", 
        "Você dominou esta matéria e ganhou um BAÚ MÁGICO! Vamos abrir?", 
        "🏆", 
        () => { window.location.href = '../index.html'; }
    );
}

// Modal de Alerta
function showCustomAlert(title, message, icon, onConfirm) {
    const modal = document.getElementById('custom-alert-modal');
    document.getElementById('custom-alert-title').innerText = title;
    document.getElementById('custom-alert-message').innerText = message;
    document.getElementById('custom-alert-icon').innerText = icon;
    const btnOk = document.getElementById('custom-alert-ok');
    btnOk.onclick = () => {
        modal.classList.add('hidden');
        if (onConfirm) onConfirm();
    };
    modal.classList.remove('hidden');
}

// Atalho para o Enter
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const quizArea = document.getElementById('quiz-area');
        if (!quizArea.classList.contains('hidden')) {
            checkAnswer();
        }
    }
});