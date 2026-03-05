// --- CONFIGURAÇÕES GERAIS ---
const levels = ['soma', 'subtracao', 'multiplicacao', 'divisao'];
const pageId = document.body.id;

const allAvatars = ['🦊', '🐱', '🐶', '🦁', '🐸', '🦄', '🤖', '👽', '🐉', '🦉'];
const defaultAvatars = ['🦊', '🐱'];
let currentSelectedAvatar = '🦊';

document.addEventListener('DOMContentLoaded', () => {
    loadUserProfile(); 
    
    if (pageId === 'page-home') {
        initHome();
        checkLootBoxes(); 
        renderAvatarGrid(); 
    }
    if (pageId === 'page-study') initStudy();
});

// --- SISTEMA DE AVISOS ANIMADOS (MODAL) ---
function showCustomAlert(title, message, icon = '🔔', isConfirm = false, onConfirm = null) {
    const modal = document.getElementById('custom-alert-modal');
    if (!modal) return;

    document.getElementById('custom-alert-title').innerText = title;
    document.getElementById('custom-alert-message').innerText = message;
    document.getElementById('custom-alert-icon').innerText = icon;
    
    const btnOk = document.getElementById('custom-alert-ok');
    const btnCancel = document.getElementById('custom-alert-cancel');
    
    const newBtnOk = btnOk.cloneNode(true);
    btnOk.parentNode.replaceChild(newBtnOk, btnOk);
    const newBtnCancel = btnCancel.cloneNode(true);
    btnCancel.parentNode.replaceChild(newBtnCancel, btnCancel);
    
    if (isConfirm) {
        newBtnCancel.classList.remove('hidden');
        newBtnOk.innerText = "Sim!";
        newBtnOk.onclick = () => {
            closeCustomAlert();
            if (onConfirm) onConfirm();
        };
        newBtnCancel.onclick = closeCustomAlert;
    } else {
        newBtnCancel.classList.add('hidden');
        newBtnOk.innerText = "Eba!";
        newBtnOk.onclick = closeCustomAlert;
    }
    
    modal.classList.remove('hidden');
}

function closeCustomAlert() {
    const modal = document.getElementById('custom-alert-modal');
    if (modal) modal.classList.add('hidden');
}

// --- SISTEMA DE PERFIL E LOOT BOX ---
function loadAvatars() {
    let unlocked = JSON.parse(localStorage.getItem('unlockedAvatars'));
    if (!unlocked) {
        unlocked = defaultAvatars;
        localStorage.setItem('unlockedAvatars', JSON.stringify(unlocked));
    }
    return unlocked;
}

function renderAvatarGrid() {
    const grid = document.getElementById('avatar-grid');
    if (!grid) return;
    grid.innerHTML = ''; 
    
    const unlocked = loadAvatars();

    allAvatars.forEach(avatar => {
        const btn = document.createElement('button');
        
        if (unlocked.includes(avatar)) {
            btn.className = `avatar-option ${currentSelectedAvatar === avatar ? 'selected' : ''}`;
            btn.innerText = avatar;
            btn.onclick = () => selectAvatar(avatar, btn);
        } else {
            btn.className = 'avatar-option locked';
            btn.innerText = '🔒';
            btn.onclick = () => showCustomAlert("Avatar Bloqueado", "Ganhe baús mágicos completando desafios para desbloquear!", "🔒");
        }
        grid.appendChild(btn);
    });
}

function checkLootBoxes() {
    const progressoAtual = parseInt(localStorage.getItem('mathProgress')) || 0;
    const unlocked = loadAvatars();
    
    const caixasGanhas = progressoAtual;
    const caixasAbertas = unlocked.length - defaultAvatars.length;
    const caixasDisponiveis = caixasGanhas - caixasAbertas;

    const rewardSection = document.getElementById('reward-section');
    const chestCount = document.getElementById('chest-count');

    if (rewardSection && chestCount) {
        if (caixasDisponiveis > 0) {
            rewardSection.classList.remove('hidden'); 
            chestCount.innerText = caixasDisponiveis;
        } else {
            rewardSection.classList.add('hidden'); 
        }
    }
}

function openLootBox() {
    const unlocked = loadAvatars();
    const locked = allAvatars.filter(a => !unlocked.includes(a));

    if (locked.length === 0) {
        showCustomAlert("Tudo Liberado!", "Você já desbloqueou todos os avatares disponíveis! Parabéns!", "🏆");
        checkLootBoxes();
        return;
    }

    const randomIndex = Math.floor(Math.random() * locked.length);
    const newAvatar = locked[randomIndex];

    unlocked.push(newAvatar);
    localStorage.setItem('unlockedAvatars', JSON.stringify(unlocked));

    showCustomAlert("Novo Avatar!", `UAU! O baú se abriu e você ganhou: ${newAvatar}\nVá no seu perfil para equipá-lo.`, "🎁");

    checkLootBoxes(); 
    renderAvatarGrid(); 
}

function toggleProfile() {
    document.getElementById('profile-modal').classList.toggle('hidden');
    renderAvatarGrid(); 
}

function selectAvatar(icon, buttonElement) {
    currentSelectedAvatar = icon;
    const buttons = document.querySelectorAll('.avatar-option:not(.locked)');
    buttons.forEach(btn => btn.classList.remove('selected'));
    buttonElement.classList.add('selected');
}

function saveProfile() {
    const nameInput = document.getElementById('hero-name-input').value.trim();
    const finalName = nameInput !== '' ? nameInput : 'Herói';

    localStorage.setItem('userName', finalName);
    localStorage.setItem('userAvatar', currentSelectedAvatar);

    loadUserProfile();
    toggleProfile();
}

function loadUserProfile() {
    const savedName = localStorage.getItem('userName') || 'Herói';
    const savedAvatar = localStorage.getItem('userAvatar') || '🦊';
    currentSelectedAvatar = savedAvatar;

    const displayName = document.getElementById('display-name');
    const displayAvatar = document.getElementById('display-avatar');
    const heroNameInput = document.getElementById('hero-name-input');
    const relluGreeting = document.getElementById('rellu-greeting');

    if (displayName) displayName.innerText = savedName;
    if (displayAvatar) displayAvatar.innerText = savedAvatar;
    if (heroNameInput) heroNameInput.value = savedName;
    if (relluGreeting) relluGreeting.innerText = `Olá, ${savedName}! Eu sou a Rellu. Prontos para estudar?`;
}

// --- LÓGICA DA HOME E TRILHA ---
function initHome() {
    const progressoAtual = parseInt(localStorage.getItem('mathProgress')) || 0;

    levels.forEach((level, index) => {
        const btn = document.getElementById(`btn-${level}`);
        if (!btn) return;

        if (index <= progressoAtual) {
            btn.classList.remove('locked');
            btn.innerHTML = btn.innerHTML.replace('🔒', '⭐');
        } else {
            btn.classList.add('locked');
            btn.onclick = (e) => {
                e.preventDefault();
                showCustomAlert("Acesso Bloqueado!", "Complete o nível anterior para abrir este baú mágico!", "🔒");
            }
        }
    });
}

function goToStudy(levelId) {
    window.location.href = `html/study.html?level=${levelId}`;
}

function resetProgress() {
    showCustomAlert(
        "Zerar a Brincadeira?", 
        "Tem certeza que deseja recomeçar? Você perderá seus avatares ganhos!", 
        "⚠️", 
        true, 
        () => {
            localStorage.removeItem('mathProgress');
            localStorage.removeItem('unlockedAvatars');
            location.reload();
        }
    );
}

// --- INTEGRAÇÃO DA IA RELLU ---
function toggleRellu() {
    const chat = document.getElementById('rellu-chat');
    if(chat) chat.classList.toggle('hidden');
}

function enviarMensagemRellu() {
    const input = document.getElementById('rellu-user-input');
    const mensagem = input.value.trim();
    if (mensagem === '') return;

    const chatBox = document.getElementById('rellu-messages');

    const msgUser = document.createElement('div');
    msgUser.className = 'msg user';
    msgUser.innerText = mensagem;
    chatBox.appendChild(msgUser);
    
    input.value = ''; 
    chatBox.scrollTop = chatBox.scrollHeight; 

    setTimeout(() => {
        const msgRellu = document.createElement('div');
        msgRellu.className = 'msg rellu';
        
        const textoMin = mensagem.toLowerCase();
        if (textoMin.includes('ajuda') || textoMin.includes('difícil')) {
            msgRellu.innerText = 'Matemática é como um quebra-cabeça! Se estiver difícil, tente assistir ao vídeo lá no Cineminha Matemático.';
        } else if (textoMin.includes('oi') || textoMin.includes('olá')) {
            msgRellu.innerText = `Olá de novo, ${localStorage.getItem('userName') || 'Herói'}! Escolha um minigame ou vá para a trilha!`;
        } else {
            msgRellu.innerText = 'Hmm, muito bem! A prática leva a perfeição. Continue assim! ⭐';
        }
        
        chatBox.appendChild(msgRellu);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
    const relluInput = document.getElementById('rellu-user-input');
    if(relluInput) {
        relluInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') enviarMensagemRellu();
        });
    }
});