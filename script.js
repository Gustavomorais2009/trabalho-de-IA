// Dados do Quiz
const perguntasQuiz = [
    {
        pergunta: "O que significa a sigla BOP?",
        alternativas: [
            "Batalhão de Operações Policiais",
            "Batalhão de Operações de Paz",
            "Brigada de Operações Policiais",
            "Batalhão de Operações Prioritárias"
        ],
        correta: 0
    },
    {
        pergunta: "Em que ano foi fundado o BOP?",
        alternativas: [
            "1978",
            "1988",
            "1998",
            "2008"
        ],
        correta: 1
    },
    {
        pergunta: "Qual é uma das principais missões do BOP?",
        alternativas: [
            "Trânsito urbano",
            "Resgate de reféns",
            "Polícia comunitária",
            "Fiscalização ambiental"
        ],
        correta: 1
    },
    {
        pergunta: "Qual o lema do BOP?",
        alternativas: [
            "Paz e Justiça",
            "Força, Honra e Disciplina",
            "Servir e Proteger",
            "Coragem e Determinação"
        ],
        correta: 1
    },
    {
        pergunta: "O BOP é uma unidade de que tipo?",
        alternativas: [
            "Administrativa",
            "Especializada/Elite",
            "Comunitária",
            "Educacional"
        ],
        correta: 1
    }
];

let perguntaAtualQuiz = 0;
let pontuacao = 0;
let respostasUsuario = [];

// Inicializar Quiz
function inicializarQuiz() {
    perguntaAtualQuiz = 0;
    pontuacao = 0;
    respostasUsuario = [];
    mostrarPergunta();
}

// Mostrar pergunta atual
function mostrarPergunta() {
    const perguntaContainer = document.getElementById('pergunta-texto');
    const alternativasContainer = document.getElementById('alternativas-container');
    const resultadoContainer = document.getElementById('resultado-container');
    
    if (perguntaAtualQuiz < perguntasQuiz.length) {
        resultadoContainer.style.display = 'none';
        alternativasContainer.style.display = 'flex';
        
        const pergunta = perguntasQuiz[perguntaAtualQuiz];
        perguntaContainer.textContent = pergunta.pergunta;
        
        alternativasContainer.innerHTML = '';
        pergunta.alternativas.forEach((alt, index) => {
            const botao = document.createElement('button');
            botao.className = 'btn-alternativa';
            botao.textContent = alt;
            botao.onclick = () => verificarResposta(index);
            alternativasContainer.appendChild(botao);
        });
    } else {
        mostrarResultado();
    }
}

// Verificar resposta
function verificarResposta(resposta) {
    const pergunta = perguntasQuiz[perguntaAtualQuiz];
    const isCorreta = resposta === pergunta.correta;
    
    if (isCorreta) {
        pontuacao++;
    }
    
    respostasUsuario.push({
        pergunta: pergunta.pergunta,
        resposta: pergunta.alternativas[resposta],
        correta: isCorreta,
        respostaCorreta: pergunta.alternativas[pergunta.correta]
    });
    
    // Destacar resposta
    const botoes = document.querySelectorAll('.btn-alternativa');
    botoes.forEach((botao, index) => {
        botao.disabled = true;
        if (index === pergunta.correta) {
            botao.classList.add('correto');
        }
        if (index === resposta && resposta !== pergunta.correta) {
            botao.classList.add('incorreto');
        }
    });
    
    // Próxima pergunta após 1 segundo
    setTimeout(() => {
        perguntaAtualQuiz++;
        mostrarPergunta();
    }, 1000);
}

// Mostrar resultado final
function mostrarResultado() {
    const perguntaContainer = document.getElementById('pergunta-texto');
    const alternativasContainer = document.getElementById('alternativas-container');
    const resultadoContainer = document.getElementById('resultado-container');
    const resultadoTexto = document.getElementById('resultado-texto');
    
    alternativasContainer.style.display = 'none';
    resultadoContainer.style.display = 'block';
    perguntaContainer.textContent = 'Quiz Finalizado!';
    
    const percentual = (pontuacao / perguntasQuiz.length) * 100;
    let mensagem = '';
    
    if (percentual === 100) {
        mensagem = `🎖️ Excelente! Você acertou ${pontuacao} de ${perguntasQuiz.length} perguntas! Você realmente conhece o BOP! Parabéns! 🎖️`;
    } else if (percentual >= 80) {
        mensagem = `👍 Muito bom! Você acertou ${pontuacao} de ${perguntasQuiz.length} perguntas. Quase lá! Continue estudando sobre o BOP! 👍`;
    } else if (percentual >= 60) {
        mensagem = `📚 Bom trabalho! Você acertou ${pontuacao} de ${perguntasQuiz.length} perguntas. Estude um pouco mais e tente novamente! 📚`;
    } else {
        mensagem = `💪 Continue se dedicando! Você acertou ${pontuacao} de ${perguntasQuiz.length} perguntas. Que tal revisar o conteúdo sobre o BOP? 💪`;
    }
    
    resultadoTexto.innerHTML = `
        ${mensagem}<br><br>
        <strong>Resumo das respostas:</strong><br>
        ${respostasUsuario.map((res, idx) => `
            <div style="margin-top: 10px; text-align: left;">
                <strong>${idx + 1}. ${res.pergunta}</strong><br>
                Sua resposta: ${res.resposta} ${res.correta ? '✅' : '❌'}<br>
                ${!res.correta ? `Resposta correta: ${res.respostaCorreta}<br>` : ''}
            </div>
        `).join('')}
    `;
}

// Reiniciar quiz
function reiniciarQuiz() {
    inicializarQuiz();
}

// Efeito de digitação no banner
function digitarTexto(elemento, texto, velocidade = 100) {
    let i = 0;
    elemento.innerHTML = '';
    function typeWriter() {
        if (i < texto.length) {
            elemento.innerHTML += texto.charAt(i);
            i++;
            setTimeout(typeWriter, velocidade);
        }
    }
    typeWriter();
}

// Animação ao rolar a página
function animarAoRolar() {
    const elementos = document.querySelectorAll('.card, .galeria-item, .sobre-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elementos.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    inicializarQuiz();
    animarAoRolar();
    
    // Efeito de digitação no banner
    const bannerTitle = document.querySelector('.banner-content h2');
    if (bannerTitle) {
        const textoOriginal = bannerTitle.textContent;
        bannerTitle.textContent = '';
        digitarTexto(bannerTitle, textoOriginal, 50);
    }
    
    // Adicionar efeito hover nas imagens da galeria
    const galeriaItems = document.querySelectorAll('.galeria-item');
    galeriaItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                // Criar modal para imagem em tamanho maior
                const modal = document.createElement('div');
                modal.style.position = 'fixed';
                modal.style.top = '0';
                modal.style.left = '0';
                modal.style.width = '100%';
                modal.style.height = '100%';
                modal.style.backgroundColor = 'rgba(0,0,0,0.9)';
                modal.style.display = 'flex';
                modal.style.alignItems = 'center';
                modal.style.justifyContent = 'center';
                modal.style.zIndex = '1000';
                modal.style.cursor = 'pointer';
                
                const imgModal = document.createElement('img');
                imgModal.src = img.src;
                imgModal.style.maxWidth = '90%';
                imgModal.style.maxHeight = '90%';
                imgModal.style.borderRadius = '10px';
                imgModal.style.border = '3px solid #ffd700';
                
                modal.appendChild(imgModal);
                document.body.appendChild(modal);
                
                modal.onclick = () => {
                    modal.remove();
                };
            }
        });
    });
});

// Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contador de tempo no site (opcional)
let tempoSite = 0;
setInterval(() => {
    tempoSite++;
    const contadorElement = document.getElementById('tempo-site');
    if (contadorElement) {
        const horas = Math.floor(tempoSite / 3600);
        const minutos = Math.floor((tempoSite % 3600) / 60);
        const segundos = tempoSite % 60;
        contadorElement.textContent = `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    }
}, 1000);