const verificaComissao = require('./verificaComissao');
const calculaComissao = require('./calculaComissao');

const valorVenda = 12000;

const porcentagem = verificaComissao(valorVenda);

const valorComissao = calculaComissao(valorVenda, porcentagem);

console.log("Valor da Venda: R$ " + valorVenda.toFixed(2));
console.log("Valor da Comissão: R$ " + valorComissao.toFixed(2));