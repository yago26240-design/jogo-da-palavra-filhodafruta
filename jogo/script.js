function iniciarJogo() {
    let nome = document.getElementById("playerName").value;
    
    if (nome.trim() === "") {
        nome = "Desconhecido";
    }

    const palavras = ["maçã", "banana", "laranja", "uva", "morango", "melancia", "abacaxi", "limão", "pêssego", "mamão"];
    const dicas = [
        "Guarda a gravidade na história e o veneno nos contos antigos.",
        "Nasce apontando para o chão, mas desafia a gravidade em busca do sol.",
        "Antes de ser fruta, era apenas uma árvore; seu nome batizou um matiz.",
        "Chora lágrimas que se transformam no néctar dos deuses e envelhece com nobreza.",
        "A única de sua linhagem a exibir sua descendência como uma armadura externa.",
        "Um oásis encapsulado em uma couraça esmeralda; por dentro, um mar rubi.",
        "Veste escamas geométricas e ostenta uma coroa de espadas, mas seu coração é doce.",
        "Pequeno lorde esmeralda, seu sangue faz os lábios recuarem em reverência.",
        "Veste um manto de veludo pálido e protege um coração de madeira rígida.",
        "Um cofre alaranjado que esconde centenas de pérolas de ônix em seu ventre."
    ];

    let totalPontos = 0;

    for (let i = 0; i < palavras.length; i++) {
        let palavraAtual = palavras[i];
        let dicaAtual = dicas[i];
        
        let tentativasRestantes = 3;
        let tentativaAtual = 1;
        let acertou = false;

        while (tentativasRestantes > 0 && !acertou) {
            let chute = prompt(`${nome.toUpperCase()}, RODADA ${i + 1}/10\n\nDica: ${dicaAtual}\nTentativa ${tentativaAtual}/3\nPontuação Atual: ${totalPontos}\n\nQual é a fruta?`);

            if (chute === null) {
                alert(`Você saiu de fininho! Sua pontuação foi: ${totalPontos}`);
                return; 
            }

            if (chute.trim().toLowerCase() === palavraAtual) {
                let pontosGanhos = 0;
                if (tentativaAtual === 1) pontosGanhos = 10;
                else if (tentativaAtual === 2) pontosGanhos = 5;
                else if (tentativaAtual === 3) pontosGanhos = 2;
                
                totalPontos += pontosGanhos;
                alert(`AÍ SIM! Acertou na ${tentativaAtual}ª tentativa! +${pontosGanhos} pontos.`);
                acertou = true; 
            } else {
                tentativasRestantes--;
                tentativaAtual++;
                if (tentativasRestantes > 0) {
                    alert("Errou feio! Tente novamente.");
                }
            }
        }

        if (!acertou) {
            totalPontos -= 10; 
            alert(`Acabaram as chances! A fruta era: ${palavraAtual.toUpperCase()}.\nVocê perdeu 10 pontos.`);
        }
    }

    alert(`FIM DE JOGO, ${nome.toUpperCase()}!\n\nVocê terminou o desafio com ${totalPontos} pontos.`);
}