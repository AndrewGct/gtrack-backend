// ======================================
// FUNÇÕES DE DATA
// ======================================

let semanaAtual = 0;

function pegarDomingoAtual() {
    const hoje = new Date();
    const diaSemana = hoje.getDay();

    const domingo = new Date(hoje);
    domingo.setDate(hoje.getDate() - diaSemana);
    domingo.setDate(domingo.getDate() + (semanaAtual * 7));

    return domingo;
}

function formatarHorario(h, m) {
    return (h < 10 ? "0" + h : h) + ":" + (m === 0 ? "00" : m);
}