// ======================================
// API BASE CONFIG
// Centraliza todas as chamadas ao backend
// ======================================

const API_BASE = "http://localhost:8081";

// =============================
// USUÁRIOS
// =============================

// Login
async function loginUsuario(login, senha) {
    const response = await fetch(`${API_BASE}/usuarios/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ login, senha })
    });

    if (!response.ok) {
        throw new Error("Usuário ou senha inválidos");
    }

    return await response.json();
}

// Cadastro
async function cadastrarUsuario(usuario) {
    const response = await fetch(`${API_BASE}/usuarios`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });

    if (!response.ok) {
        throw new Error("Erro ao cadastrar usuário");
    }

    return await response.json();
}

// =============================
// TAREFAS
// =============================

// Criar tarefa vinculada ao usuário
async function criarTarefa(usuarioId, tarefa) {
    const response = await fetch(`${API_BASE}/usuarios/${usuarioId}/tarefas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tarefa)
    });
    if (!response.ok) throw new Error("Erro ao criar tarefa");
    return await response.json();
}

// Listar tarefas por usuário
async function listarTarefasPorUsuario(usuarioId) {
    const response = await fetch(`${API_BASE}/usuarios/${usuarioId}/tarefas`);
    if (!response.ok) throw new Error("Erro ao buscar tarefas");
    return await response.json();
}