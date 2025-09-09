function sortear(){
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);
    let sorteados = [];
    let numero;

    if(de >= ate){
        alert("'De' deve ser menor que 'Até'");
        reiniciar();
        return;
    } else if (quantidade > (ate - de + 1)){
        alert("Quantidade maior que o intervalo disponível");
        reiniciar();
        return;
    }


    for(let i = 0; i < quantidade; i++){
        numero = gerarNumeroAleatorio(de, ate);
        
        while(sorteados.includes(numero)){
            numero = gerarNumeroAleatorio(de, ate);
        }
        
        sorteados.push(numero);
    }
    
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`;
    alterarClasseBotao();
}

function gerarNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarClasseBotao(){
    let botao = document.getElementById('btn-reiniciar');

    if(botao.classList.contains('container__botao-desabilitado')){
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }

}

function reiniciar(){
    if (quantidade > (ate - de + 1)){
        quantidade.value = '';
        de.value = '';
        ate.value = '';
        resultado.innerHTML = '';
        alterarClasseBotao();
    } else {// nao mudar de classe se quantidade for maior que o intervalo
        quantidade.value = '';
        de.value = '';
        ate.value = '';
        resultado.innerHTML = '';
    }
}
