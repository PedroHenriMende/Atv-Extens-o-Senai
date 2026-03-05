
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //
//                                                    NÃO FUNCIONAL AINDA                                                             //


// --- CONFIGURAÇÃO DA IA REAL (GEMINI) ---
const MINHA_CHAVE_IA = "COLE_SUA_CHAVE_AQUI"; // <--- COLOQUE SUA CHAVE AQUI
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${MINHA_CHAVE_IA}`;

// 1. Função para enviar a mensagem
async function enviarMensagemRellu() {
    const input = document.getElementById('rellu-user-input');
    const mensagem = input.value.trim();
    if (mensagem === '') return;

    // Mostra a mensagem da criança na tela
    adicionarMensagemNaTela('user', mensagem);
    input.value = '';

    // Coloca um balão de "Pensando..."
    const idPensando = "pensando-" + Date.now();
    adicionarMensagemNaTela('rellu', "Deixe-me pensar... 🤔", idPensando);

    try {
        // 2. Chamar a IA Real
        const respostaDaIA = await chamarGemini(mensagem);
        
        // Substitui o "Pensando..." pela resposta real
        document.getElementById(idPensando).innerText = respostaDaIA;
    } catch (error) {
        document.getElementById(idPensando).innerText = "Ops! Minha bateria descarregou. Pode repetir? 🪫";
        console.error("Erro na IA:", error);
    }
}

// 3. O "Cérebro" que fala com o Google
async function chamarGemini(perguntaUsuario) {
    const nomeHeroi = localStorage.getItem('userName') || 'Herói';
    
    // O PROMPT: Aqui ensinamos a IA como ela deve se comportar
    const corpoRequisicao = {
        contents: [{
            parts: [{
                text: `Você é a Rellu, uma IA tutora de matemática amigável para crianças de 6 a 10 anos. 
                Seu objetivo é ajudar o(a) ${nomeHeroi} a aprender matemática brincando.
                REGRAS:
                1. Use emojis e linguagem divertida.
                2. Se a criança pedir uma resposta de conta, não dê a resposta direto! Explique como fazer (ex: use os dedos, imagine maçãs).
                3. Responda de forma curta (máximo 3 frases).
                4. Se falarem algo que não é de escola ou jogo, tente voltar ao assunto de matemática de forma gentil.
                
                Pergunta da criança: ${perguntaUsuario}`
            }]
        }]
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpoRequisicao)
    });

    const data = await response.json();
    
    // Pega o texto da resposta que o Google enviou
    return data.candidates[0].content.parts[0].text;
}

// 4. Função auxiliar para desenhar na tela
function adicionarMensagemNaTela(remetente, texto, id = null) {
    const chatBox = document.getElementById('rellu-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${remetente}`;
    msgDiv.innerText = texto;
    if (id) msgDiv.id = id;
    
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// 5. Ativar o ENTER no teclado
document.getElementById('rellu-user-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        enviarMensagemRellu();
    }
});