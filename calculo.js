// Mesma lógica da planilha Calculadora_Custos_Precificacao_Molhos_Congelados.xlsx
// (abas "Calculadora" e "Ingredientes"). A célula da planilha está ao lado de cada conta.

const EXEMPLO = {
  nome: 'Molho bolonhesa',
  rendimento: 1000, pesoBloco: 100,
  embalagem: 8, energia: 4, maoObra: 20, outros: 3,
  margem: 40, taxas: 5, precoManual: 0,
  ingredientes: [
    { nome: 'Tomate', preco: 8, qtdComprada: 1000, qtdUsada: 500 },
    { nome: 'Carne moída', preco: 28, qtdComprada: 1000, qtdUsada: 300 },
    { nome: 'Cebola', preco: 5, qtdComprada: 1000, qtdUsada: 100 },
    { nome: 'Alho', preco: 25, qtdComprada: 1000, qtdUsada: 30 },
    { nome: 'Creme de leite', preco: 4.5, qtdComprada: 200, qtdUsada: 200 },
    { nome: 'Queijo parmesão', preco: 12, qtdComprada: 200, qtdUsada: 50 },
    { nome: 'Manjericão', preco: 4, qtdComprada: 50, qtdUsada: 10 },
    { nome: 'Azeite', preco: 30, qtdComprada: 500, qtdUsada: 20 },
    { nome: 'Cogumelos', preco: 10, qtdComprada: 200, qtdUsada: 100 },
    { nome: 'Temperos diversos', preco: 8, qtdComprada: 100, qtdUsada: 10 },
  ],
};

function calcular(d) {
  const n = v => Number(v) || 0;
  // IFERROR(a/b,0): divisão por zero vira 0, como na planilha
  const div = (a, b) => (n(b) === 0 ? 0 : n(a) / n(b));

  const ingredientes = d.ingredientes.map(i => {
    const custoUnit = div(i.preco, i.qtdComprada);          // Ingredientes!D = IFERROR(B/C,0)
    return { custoUnit, custoUsado: custoUnit * n(i.qtdUsada) }; // Ingredientes!F = D*E
  });
  const totalIngredientes = ingredientes.reduce((s, i) => s + i.custoUsado, 0); // F36

  const blocos = div(d.rendimento, d.pesoBloco);                                 // B8
  const custoLote = totalIngredientes + n(d.embalagem) + n(d.energia) + n(d.maoObra) + n(d.outros); // B16
  const custoBloco = div(custoLote, blocos);                                     // B17
  const custo100g = div(custoLote, d.rendimento) * 100;                          // B18

  const taxa = n(d.taxas) / 100;
  const precoSugerido = div(custoBloco, 1 - (n(d.margem) + n(d.taxas)) / 100);   // B23
  const faturamento = precoSugerido * blocos;                                    // B24
  const lucroBloco = precoSugerido - custoBloco - precoSugerido * taxa;          // B25
  const lucroLote = lucroBloco * blocos;                                         // B26
  const margemReal = div(lucroBloco, precoSugerido) * 100;                       // B27

  const pm = n(d.precoManual);
  const manualLucroBloco = pm > 0 ? pm - custoBloco - pm * taxa : 0;            // B31
  const manualLucroLote = manualLucroBloco * blocos;                             // B32
  const manualMargem = div(manualLucroBloco, pm) * 100;                          // B33

  return { ingredientes, totalIngredientes, blocos, custoLote, custoBloco, custo100g,
    precoSugerido, faturamento, lucroBloco, lucroLote, margemReal,
    manualLucroBloco, manualLucroLote, manualMargem };
}

if (typeof module !== 'undefined') module.exports = { EXEMPLO, calcular };
