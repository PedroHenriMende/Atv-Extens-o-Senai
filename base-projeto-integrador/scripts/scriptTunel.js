// --- LÓGICA DO TÚNEL COM AVISO CUSTOMIZADO ---
let correctAnswer = 0;
let stepsCompleted = 0;
const totalSteps = 5;

document.addEventListener('DOMContentLoaded', () => {
    const savedAvatar = localStorage.getItem('userAvatar');
    if(savedAvatar) {
        document.getElementById('player-avatar').innerText = savedAvatar;
    }
    generateTunnelQuestion();
});

// Mostra o Modal de Alerta dentro do Túnel
function showTunelAlert(title, message, icon, onConfirm) {
    const modal = document.getElementById('tunel-alert-modal');
    document.getElementById('tunel-alert-title').innerText = title;
    document.getElementById('tunel-alert-message').innerText = message;
    document.getElementById('tunel-alert-icon').innerText = icon;
    
    const btnOk = document.getElementById('tunel-alert-ok');
    btnOk.onclick = () => {
        modal.classList.add('hidden');
        if (onConfirm) onConfirm();
    };
    
    modal.classList.remove('hidden');
}

function generateTunnelQuestion() {
    const input = document.getElementById('tunnel-answer');
    input.value = '';
    input.focus();
    
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    
    correctAnswer = num1 + num2;
    document.getElementById('tunnel-question').innerText = `${num1} + ${num2} = ?`;
    document.getElementById('tunnel-feedback').innerText = ''; 
}

function checkTunnelAnswer() {
    const input = document.getElementById('tunnel-answer');
    const userAnswer = parseInt(input.value);
    const feedback = document.getElementById('tunnel-feedback');

    if (isNaN(userAnswer)) {
        feedback.innerText = "Por favor, digite um número! 😅";
        feedback.className = "feedback error";
        return;
    }

    if (userAnswer === correctAnswer) {
        stepsCompleted++;
        updateProgress();

        if (stepsCompleted >= totalSteps) {
            feedback.innerText = "🎉 PARABÉNS! Você saiu do túnel! 🎉";
            feedback.className = "feedback success";
            document.getElementById('tunnel-question').innerText = "Vitória! 🏆";
            input.disabled = true;
            
            // SUBSTITUIÇÃO DO ALERT PADRÃO PELO NOSSO AVISO CUSTOMIZADO
            setTimeout(() => {
                showTunelAlert("Fim do Labirinto!", "Incrível! Você conseguiu atravessar tudo. Vamos voltar para a Home?", "🚀", () => {
                    window.location.href = '../index.html';
                });
            }, 1000);
            
        } else {
            feedback.innerText = "Muito bem! Continue correndo! 🏃💨";
            feedback.className = "feedback success";
            setTimeout(generateTunnelQuestion, 1000);
        }
    } else {
        feedback.innerText = "Ops! Resposta errada. Tente de novo! ❌";
        feedback.className = "feedback error";
        input.value = ''; 
        input.focus();
    }
}

document.getElementById('tunnel-answer').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault(); 
        checkTunnelAnswer();
    }
});

function updateProgress() {
    const percentage = (stepsCompleted / totalSteps) * 100;
    document.getElementById('tunnel-progress').style.width = `${percentage}%`;
    
    let avatarPos = percentage;
    if(avatarPos > 90) avatarPos = 90; 
    document.getElementById('player-avatar').style.left = `${avatarPos}%`;
}