function calculaComissao(valorVenda, porcentagem) {
    return valorVenda * (porcentagem / 100);
}

module.exports = calculaComissao;