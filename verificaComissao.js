function verificaComissao(valorVenda) {

    if (valorVenda <= 5000) {
        return 5;
    }
    else if (valorVenda <= 10000) {
        return 7;
    }
    else {
        return 10;
    }

}

module.exports = verificaComissao;