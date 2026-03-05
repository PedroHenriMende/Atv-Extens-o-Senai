const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 40; // Tamanho de cada bloquinho (40px)
const canvasSize = 400; // Tamanho total do canvas (400x400)
let score = 0;
let gameInterval;

// Variáveis de Matemática
let currentAnswer = 0;
let foods = []; // Array que vai guardar as maçãs com os números

// Posição inicial da cobrinha
let snake = [];
snake[0] = { x: 4 * box, y: 4 * box };

// Direção inicial
let d = "RIGHT";

// Captura as teclas do teclado
document.addEventListener("keydown", direction);

function direction(event) {
    if (event.keyCode == 37 && d != "RIGHT") d = "LEFT";
    else if (event.keyCode == 38 && d != "DOWN") d = "UP";
    else if (event.keyCode == 39 && d != "LEFT") d = "RIGHT";
    else if (event.keyCode == 40 && d != "UP") d = "DOWN";
}

// Gera uma nova conta de matemática e as maçãs
function generateMathProblem() {
    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    currentAnswer = num1 + num2;
    
    document.getElementById("math-problem").innerText = `${num1} + ${num2}`;

    // Cria 3 maçãs (1 certa e 2 erradas)
    foods = [];
    
    // 1. Maçã Correta
    foods.push({
        x: Math.floor(Math.random() * (canvasSize / box)) * box,
        y: Math.floor(Math.random() * (canvasSize / box)) * box,
        value: currentAnswer,
        isCorrect: true
    });

    // 2. Duas Maçãs Erradas
    while (foods.length < 3) {
        let wrongAnswer = currentAnswer + Math.floor(Math.random() * 5) - 2;
        if (wrongAnswer !== currentAnswer && wrongAnswer > 0) {
            foods.push({
                x: Math.floor(Math.random() * (canvasSize / box)) * box,
                y: Math.floor(Math.random() * (canvasSize / box)) * box,
                value: wrongAnswer,
                isCorrect: false
            });
        }
    }
}

// Verifica se a cobrinha bateu nela mesma
function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) {
            return true;
        }
    }
    return false;
}

// Função principal que desenha tudo a cada frame
function draw() {
    // Limpa o canvas (Fundo verde claro e escuro quadriculado opcional, aqui pintamos sólido)
    ctx.fillStyle = "#A2D149";
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // Desenha a Cobrinha
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? "#4B0082" : "#8A2BE2"; // Cabeça mais escura
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "#FFF";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Desenha as Maçãs (com os números dentro)
    for (let i = 0; i < foods.length; i++) {
        // Círculo da maçã
        ctx.fillStyle = "#E74C3C"; // Vermelho
        ctx.beginPath();
        ctx.arc(foods[i].x + box/2, foods[i].y + box/2, box/2.2, 0, Math.PI * 2);
        ctx.fill();

        // Número dentro da maçã
        ctx.fillStyle = "white";
        ctx.font = "20px 'Comic Sans MS', Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(foods[i].value, foods[i].x + box/2, foods[i].y + box/2);
    }

    // Posição atual da cabeça
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Movimentação
    if (d == "LEFT") snakeX -= box;
    if (d == "UP") snakeY -= box;
    if (d == "RIGHT") snakeX += box;
    if (d == "DOWN") snakeY += box;

    // Verifica se comeu alguma maçã
    let ateFood = false;
    for (let i = 0; i < foods.length; i++) {
        if (snakeX == foods[i].x && snakeY == foods[i].y) {
            if (foods[i].isCorrect) {
                // Acertou a conta!
                score++;
                document.getElementById("score").innerText = score;
                generateMathProblem(); // Gera nova conta
                ateFood = true;
            } else {
                // Comeu o número errado = Game Over
                gameOver("Você comeu a resposta errada!");
                return;
            }
        }
    }

    // Se não comeu, remove o rabo (para ela não crescer infinitamente)
    if (!ateFood) {
        snake.pop();
    }

    // Nova cabeça
    let newHead = { x: snakeX, y: snakeY };

    // Regras de Game Over (Bater nas paredes ou no próprio corpo)
    if (snakeX < 0 || snakeX >= canvasSize || snakeY < 0 || snakeY >= canvasSize || collision(newHead, snake)) {
        gameOver("Você bateu!");
        return;
    }

    // Adiciona a nova cabeça
    snake.unshift(newHead);
}

// Função para encerrar o jogo
function gameOver(reason) {
    clearInterval(gameInterval); // Para o jogo
    document.getElementById("game-over").classList.remove("hidden");
    document.getElementById("final-message").innerText = `${reason} Pontuação final: ${score}`;
}

// Inicializa o jogo
generateMathProblem();
gameInterval = setInterval(draw, 150); // Atualiza a tela a cada 150 milissegundos (velocidade)