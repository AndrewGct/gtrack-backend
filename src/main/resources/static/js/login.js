// ======================================
// LOGIN
// Responsável apenas pelo login
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const formLogin = document.getElementById("formLogin");
    if (!formLogin) return;

    formLogin.addEventListener("submit", async function (e) {
        e.preventDefault();

        const loginInput = document.getElementById("usuario").value.trim();
        const senha = document.getElementById("senha").value;

        if (!loginInput || !senha) {
            alert("Preencha todos os campos!");
            return;
        }

        try {
            const usuario = await loginUsuario(loginInput, senha);

            // Salva apenas ID da sessão
            localStorage.setItem("usuarioLogado", usuario.id);

            window.location.href = "/pages/tarefas.html";

        } catch (error) {
            alert("Usuário/email ou senha incorretos!");
        }
    });
});