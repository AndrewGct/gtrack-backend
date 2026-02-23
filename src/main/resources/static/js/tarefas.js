// ======================================
// TAREFAS - Funcionalidades completas
// ======================================

var tarefaSelecionada = null;

var celulaSelecionada = null;

document.addEventListener("DOMContentLoaded", function () {
    var usuarioId = localStorage.getItem("usuarioLogado");
    if (!usuarioId) {
        window.location.href = "../index.html";
        return;
    }

    // Gera a agenda inicial
    gerarCabecalho();
    gerarAgenda();
    carregarTarefas();
    ativarSelecaoCelulas();

    // Navegação semanas
    var btnAnterior = document.getElementById("semanaAnterior");
    if (btnAnterior) {
        btnAnterior.addEventListener("click", function () {
            semanaAtual--;
            gerarCabecalho();
            gerarAgenda();
            carregarTarefas();
            ativarSelecaoCelulas();
        });
    }

    var btnProxima = document.getElementById("proximaSemana");
    if (btnProxima) {
        btnProxima.addEventListener("click", function () {
            semanaAtual++;
            gerarCabecalho();
            gerarAgenda();
            carregarTarefas();
            ativarSelecaoCelulas();
        });
    }

    // Botão de logout
    var btnVoltar = document.getElementById("btnVoltar");
    if (btnVoltar) {
        btnVoltar.addEventListener("click", voltarLogin);
    }

    // Botão adicionar tarefa
    var btnAdicionar = document.getElementById("btnAdicionarTarefa");
    if (btnAdicionar) {
        btnAdicionar.addEventListener("click", abrirPopup);
    }
    
    // ==============================
    // BOTÕES SUPERIORES DA TABELA
    // ==============================

    var btnAdicionar = document.getElementById("btnAdicionar");
    if (btnAdicionar) {
        btnAdicionar.addEventListener("click", function () {

            if (!celulaSelecionada) {
                alert("Selecione uma célula primeiro.");
                return;
            }

            abrirModalCriarTarefa({
                celula: celulaSelecionada,
                horario: celulaSelecionada.getAttribute("data-horario")
            });
        });
    }

    var btnConcluir = document.getElementById("btnConcluir");
    if (btnConcluir) {
        btnConcluir.addEventListener("click", async function () {

            if (!tarefaSelecionada) {
                alert("Selecione uma tarefa.");
                return;
            }

            var tarefaId = tarefaSelecionada.getAttribute("data-id");

            await fetch(
                `http://localhost:8081/usuarios/${localStorage.getItem("usuarioLogado")}/tarefas/${tarefaId}/concluir`,
                { method: "PUT" }
            );

            tarefaSelecionada.classList.toggle("concluida");
        });
    }

    var btnExcluir = document.getElementById("btnExcluir");
    if (btnExcluir) {
        btnExcluir.addEventListener("click", async function () {

            if (!tarefaSelecionada) {
                alert("Selecione uma tarefa.");
                return;
            }

            if (!confirm("Deseja excluir?")) return;

            var tarefaId = tarefaSelecionada.getAttribute("data-id");

            await fetch(
                `http://localhost:8081/usuarios/${localStorage.getItem("usuarioLogado")}/tarefas/${tarefaId}`,
                { method: "DELETE" }
            );

            tarefaSelecionada.remove();
            tarefaSelecionada = null;
        });
    }

});


function abrirPopup() {
    if (!celulaSelecionada) {
        alert("Selecione uma célula para criar a tarefa!");
        return;
    }

    var titulo = prompt("Digite o título da tarefa:");
    if (!titulo) return;

    var horario = celulaSelecionada.getAttribute("data-horario") || "09:00";
    var usuarioId = localStorage.getItem("usuarioLogado");

    var novaTarefa = {
        titulo: titulo,
        horario: horario,
        concluida: false
    };

    criarTarefa(usuarioId, novaTarefa)
        .then(function (tarefaCriada) {
            renderizarTarefaNaCelula(celulaSelecionada, tarefaCriada);
        })
        .catch(function (err) {
            alert("Erro ao criar tarefa: " + err.message);
        });
}
// =============================
// Logout
// =============================
function voltarLogin() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "../index.html";
}

// =============================
// Seleção de células + Drag & Drop
// =============================
function ativarSelecaoCelulas() {

    var celulas = document.querySelectorAll(".agenda td");

    celulas.forEach(function (td) {

        td.addEventListener("click", function (e) {

            // Se clicou dentro de uma tarefa, pega a célula pai
            var celula = e.target.closest("td");

            if (!celula) return;

            if (celulaSelecionada) {
                celulaSelecionada.classList.remove("selecionada");
            }

            celulaSelecionada = celula;
            celula.classList.add("selecionada");
        });

        // Drag over
        td.addEventListener("dragover", function (e) {
            e.preventDefault();
        });

        // Drop
        td.addEventListener("drop", function (e) {
            e.preventDefault();

            var tarefaId = e.dataTransfer.getData("text/plain");

            var tarefaDiv = document.querySelector(
                ".tarefa[data-id='" + tarefaId + "']"
            );

            if (tarefaDiv) {
                td.appendChild(tarefaDiv);
            }
        });

    });
}

// =============================
// Renderizar tarefas
// =============================
function renderizarTarefaNaCelula(celula, tarefa) {
    var div = document.createElement("div");
    div.className = "tarefa";
    div.draggable = true;
    div.setAttribute("data-id", tarefa.id);

    div.addEventListener("click", function (e) {
        e.stopPropagation();
        if (tarefaSelecionada) {
            tarefaSelecionada.classList.remove("selecionada-tarefa");
        }
        tarefaSelecionada = div;
        div.classList.add("selecionada-tarefa");
    });

    // Texto da tarefa
    var texto = document.createElement("span");
    texto.textContent = tarefa.titulo;
    div.appendChild(texto);

    // Drag & drop
    div.addEventListener("dragstart", function (e) {
        e.dataTransfer.setData("text/plain", tarefa.id);
        div.classList.add("dragging");
    });

    div.addEventListener("dragend", function () {
        div.classList.remove("dragging");
    });

    celula.appendChild(div);
}
// =============================
// Concluir / Excluir tarefas
// =============================
function concluirTarefa(id, elemento) {
    elemento.classList.toggle("concluida");
    // Aqui você pode chamar o backend para atualizar o status
}

async function excluirTarefa(id, elemento) {
    if (!confirm("Deseja realmente excluir essa tarefa?")) return;

    const usuarioId = localStorage.getItem("usuarioLogado");

    try {
        await fetch(`http://localhost:8081/usuarios/${usuarioId}/tarefas/${id}`, {
            method: "DELETE"
        });

        // Remove da interface
        elemento.remove();

        // Limpa seleção
        if (tarefaSelecionada === elemento) tarefaSelecionada = null;

        // Remove classe que bloqueia a célula
        const celula = elemento.parentNode;
        if (celula) celula.classList.remove("tem-tarefa");

    } catch (erro) {
        alert("Erro ao excluir tarefa: " + erro.message);
    }
}
// =============================
// Carregar tarefas do backend
// =============================
function carregarTarefas() {

    var usuarioId = localStorage.getItem("usuarioLogado");
    if (!usuarioId) return;

    listarTarefasPorUsuario(usuarioId)
        .then(function (tarefas) {

            var tarefasExistentes = document.querySelectorAll(".tarefa");
            tarefasExistentes.forEach(function (t) {
                t.remove();
            });

            tarefas.forEach(function (tarefa) {

                var celula = document.querySelector(
    `.agenda td[data-horario='${tarefa.horarioInicio}'][data-data='${tarefa.data}']`
);

                if (celula) {
                    renderizarTarefaNaCelula(celula, tarefa);

                    if (tarefa.concluida) {
                        var tarefaDiv = celula.querySelector(
                            ".tarefa[data-id='" + tarefa.id + "']"
                        );
                        if (tarefaDiv) {
                            tarefaDiv.classList.add("concluida");
                        }
                    }
                }

            });

        })
        .catch(function (erro) {
            console.error("Erro ao carregar tarefas:", erro);
        });

} 
        // ======================================
// MODAL CRIAR TAREFA
// ======================================
window.abrirModalCriarTarefa = function(dados) {

    // Remove modal antigo
    const antigo = document.getElementById("modal-tarefa-dinamico");
    if (antigo) antigo.remove();

    // Cria overlay
    const overlay = document.createElement("div");
    overlay.id = "modal-tarefa-dinamico";
    overlay.className = "modal";
    overlay.style.zIndex = "9999"; // garante que fique acima

    const modal = document.createElement("div");
    modal.className = "modal-content";

    modal.innerHTML = `
        <h3>Nova Tarefa</h3>
        <input type="text" id="tituloTarefaModal" placeholder="Nome da tarefa">
        <div class="modal-botoes">
            <button id="btnSalvarModal">Salvar</button>
            <button id="btnCancelarModal">Cancelar</button>
        </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Botão cancelar
    document.getElementById("btnCancelarModal").onclick = () => overlay.remove();

    // Botão salvar
    document.getElementById("btnSalvarModal").onclick = async function() {

        const titulo = document.getElementById("tituloTarefaModal").value.trim();
        if (!titulo) {
            alert("Digite um título!");
            return;
        }

        const usuarioId = localStorage.getItem("usuarioLogado");

        const novaTarefa = {
            titulo: titulo,
            data: pegarDataDaCelula(dados.celula),
            horarioInicio: dados.horario,
            horarioFim: dados.horario,
            concluida: false
        };

        try {
            const tarefaCriada = await criarTarefa(usuarioId, novaTarefa);
            renderizarTarefaNaCelula(dados.celula, tarefaCriada);
            tarefaSelecionada = null;
            overlay.remove();
        } catch (erro) {
            alert("Erro ao salvar tarefa: " + erro.message);
        }
    };
};

function pegarDataDaCelula(celula) {
    if (!celula) return null;
    const coluna = celula.cellIndex;
    const cabecalho = document.querySelectorAll("#cabecalhoDias th")[coluna];
    if (!cabecalho) return null;
    const texto = cabecalho.innerText.split("\n")[1];
    return texto;
}
