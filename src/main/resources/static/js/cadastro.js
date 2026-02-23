// ======================================
// CADASTRO
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const formCadastro = document.getElementById("formCadastro");
    if (!formCadastro) return;

    formCadastro.addEventListener("submit", async function (e) {
        e.preventDefault();

        const nome = document.getElementById("novoUsuario").value.trim();
        const email = document.getElementById("novoEmail").value.trim();
        const senha = document.getElementById("novaSenha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;

        if (!nome || !email || !senha || !confirmarSenha) {
            alert("Preencha todos os campos!");
            return;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alert("Digite um email válido!");
            return;
        }

        if (senha !== confirmarSenha) {
            alert("As senhas não coincidem!");
            return;
        }

        try {
            await cadastrarUsuario({
                nome,
                email,
                senha
            });

            alert("Cadastro realizado com sucesso!");
            window.location.href = "/index.html";

        } catch (error) {
            alert("Erro ao cadastrar usuário!");
        }
    });
});