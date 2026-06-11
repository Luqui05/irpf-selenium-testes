function analisarResultado(resultados) {
    const analises = [];

    for (let i = 1; i < resultados.length; i++) {
        const anterior = resultados[i - 1];
        const atual = resultados[i];

        // caso a aliquota aumente
        if (atual.aliquotaEfetiva > anterior.aliquotaEfetiva) {
            analises.push({
                tipo: "MUDANCA_ALIQUOTA",
                rendaAnterior: anterior.rendaTributavel,
                rendaAtual: atual.rendaTributavel,
                aliquotaAnterior: anterior.aliquotaEfetiva,
                aliquotaAtual: atual.aliquotaEfetiva,
                observacao: "A alíquota efetiva aumentou com a renda."
            });
        }

        // caso ele deixe de ser isento
        if (anterior.impostoDevido === 0 && atual.impostoDevido > 0) {
            analises.push({
                tipo: "INICIO_IMPOSTO",
                rendaAnterior: anterior.rendaTributavel,
                rendaAtual: atual.rendaTributavel,
                impostoAnterior: anterior.impostoDevido,
                impostoAtual: atual.impostoDevido,
                observacao: "O imposto devido deixou de ser zero."
            });
        }

        if (atual.aliquotaEfetiva < anterior.aliquotaEfetiva) {
            analises.push({
                tipo: "ANOMALIA",
                rendaAnterior: anterior.rendaTributavel,
                rendaAtual: atual.rendaTributavel,
                aliquotaAnterior: anterior.aliquotaEfetiva,
                aliquotaAtual: atual.aliquotaEfetiva,
                observacao: "A alíquota efetiva reduziu mesmo com aumento de renda."
            });
        }
    }

    return analises;
}

module.exports = {
    analisarResultado
};