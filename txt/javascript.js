let indiceAtual = 0;

function abrirPresente() {
    // 1. Esconde a tela de presente
    document.getElementById('overlay').style.display = 'none';
    
    // 2. Mostra o conteúdo principal
    const conteudo = document.getElementById('conteudo-principal');
    conteudo.style.display = 'block';

    // 3. Faz o disco de vinil rodar
    const disco = document.getElementById('meuDisco');
    if (disco) {
        disco.classList.add('rodando');
    }

    // 4. Inicia a chuva de corações/botões nas laterais
    setInterval(() => {
        criarCoracao('chuva-esquerda');
        criarCoracao('chuva-direita');
    }, 300);
}

function mudarPoema(direcao) {
    const poemas = document.querySelectorAll('.bloco-poema');
    if (poemas.length === 0) return;

    // Remove a classe ativo do atual
    poemas[indiceAtual].classList.remove('ativo');
    
    // Calcula o próximo índice
    indiceAtual += direcao;
    
    if (indiceAtual >= poemas.length) {
        indiceAtual = 0;
    } else if (indiceAtual < 0) {
        indiceAtual = poemas.length - 1;
    }
    
    // Adiciona a classe ativo no novo
    poemas[indiceAtual].classList.add('ativo');
}

function criarCoracao(idFaixa) {
    const container = document.getElementById(idFaixa);
    if (!container) return;

    const elemento = document.createElement('div');
    elemento.classList.add('coracao');
    
    // Tema Coraline: Alterna entre coração e botão
    elemento.innerHTML = Math.random() > 0.5 ? '❤️' : '🔘'; 

    // Posição horizontal aleatória dentro da faixa
    elemento.style.left = Math.random() * 100 + '%';
    
    // Velocidade aleatória para não ficarem todos iguais
    const duracao = Math.random() * 3 + 2;
    elemento.style.animationDuration = duracao + 's';

    container.appendChild(elemento);

    // Remove para não travar o navegador com o tempo
    setTimeout(() => {
        elemento.remove();
    }, duracao * 1000);
}

let fotoIndice = 0;

function iniciarLoopFotos() {
    const fotos = document.querySelectorAll('.foto-loop');
    
    setInterval(() => {
        // Remove a classe 'ativa' da foto atual
        fotos[fotoIndice].classList.remove('ativa');
        
        // Vai para a próxima foto
        fotoIndice++;
        
        // Se chegar na última, volta para a primeira
        if (fotoIndice >= fotos.length) {
            fotoIndice = 0;
        }
        
        // Adiciona a classe 'ativa' na nova foto
        fotos[fotoIndice].classList.add('ativa');
    }, 4000); // 4000ms = 4 segundos
}

// CHAME ESSA FUNÇÃO DENTRO DO abrirPresente()
function abrirPresente() {
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('conteudo-principal').style.display = 'block';

    // Inicia o disco
    const disco = document.getElementById('meuDisco');
    if (disco) disco.classList.add('rodando');

    // INICIA O LOOP DE FOTOS
    iniciarLoopFotos();

    // Inicia a chuva
    setInterval(() => {
        criarCoracao('chuva-esquerda');
        criarCoracao('chuva-direita');
    }, 300);
}
const dataBase = new Date("2026-02-22T20:44:28").getTime();

function atualizarContador() {
    const agora = new Date().getTime();
    const diferenca = agora - dataBase;

    const segundosTotais = Math.floor(diferenca / 1000);
    const minutosTotais = Math.floor(segundosTotais / 60);
    const horasTotais = Math.floor(minutosTotais / 60);
    const diasTotais = Math.floor(horasTotais / 24);

    const anos = Math.floor(diasTotais / 365);
    const meses = Math.floor((diasTotais % 365) / 30);
    const dias = (diasTotais % 365) % 30;
    const horas = horasTotais % 24;
    const minutos = minutosTotais % 60;
    const segundos = segundosTotais % 60;

    // Inserindo os valores nas caixinhas
    document.getElementById('anos').innerText = anos.toString().padStart(2, '0');
    document.getElementById('meses').innerText = meses.toString().padStart(2, '0');
    document.getElementById('dias').innerText = dias.toString().padStart(2, '0');
    document.getElementById('horas').innerText = horas.toString().padStart(2, '0');
    document.getElementById('minutos').innerText = minutos.toString().padStart(2, '0');
    document.getElementById('segundos').innerText = segundos.toString().padStart(2, '0');
}

setInterval(atualizarContador, 1000);