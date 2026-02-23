// ======================================
// AGENDA (estrutura visual)
// ======================================

// =============================
// Gera cabeçalho com dias da semana
// =============================
function gerarCabecalho() {

    const cabecalho = document.getElementById("cabecalhoDias");
    if (!cabecalho) return;

    cabecalho.innerHTML = "<th>Horário</th>";

    const domingo = pegarDomingoAtual();

    for (let i = 0; i < 7; i++) {

        const diaAtual = new Date(domingo);
        diaAtual.setDate(domingo.getDate() + i);

        const th = document.createElement("th");

        const nomeDia = diaAtual.toLocaleDateString("pt-BR", { weekday: "short" });
        const data = diaAtual.toLocaleDateString("pt-BR");

        th.innerHTML = `${nomeDia}<br>${data}`;

        cabecalho.appendChild(th);
    }
}

// =============================
// Gera agenda (horários e células)
// =============================
function gerarAgenda() {

    const tbody = document.querySelector(".agenda tbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    const domingo = pegarDomingoAtual();

    for (let h = 6; h <= 18; h++) {

        for (let m of [0, 30]) {

            if (h === 18 && m === 30) continue;

            const linha = document.createElement("tr");

            const horarioFormatado = formatarHorario(h, m);

            // Coluna horário
            const horarioLabel = document.createElement("td");
            horarioLabel.textContent = horarioFormatado;
            linha.appendChild(horarioLabel);

            // Células da semana
            for (let i = 0; i < 7; i++) {

                const celula = document.createElement("td");

                celula.classList.add("agenda-celula");

                // data da coluna
                const diaAtual = new Date(domingo);
                diaAtual.setDate(domingo.getDate() + i);
                const dataFormatada = diaAtual.toLocaleDateString("pt-BR");

                
                celula.setAttribute("data-data", dataFormatada);

                
                celula.setAttribute("data-horario", horarioFormatado);

                linha.appendChild(celula);
            }

            tbody.appendChild(linha);
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    gerarCabecalho();
    gerarAgenda();
    ativarSelecaoCelulas();
});