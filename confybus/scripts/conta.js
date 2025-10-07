function criarConta(event) {
    event.preventDefault(); 

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const email = document.getElementById("e_mail").value;
    const password = document.getElementById("pass_word").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    let errors = false;

    if (!nome || nome.length < 3) {
        document.getElementById("nome-error").innerText = "Nome é obrigatório e deve ter pelo menos 3 caracteres.";
        document.getElementById("nome-error").style.display = "block";
        errors = true;
    }

    if (!telefone || telefone.length !== 9 || !/^\d+$/.test(telefone)) {
        document.getElementById("telefone-error").innerText = "Número de telefone deve ter 9 dígitos e ser composto apenas por números.";
        document.getElementById("telefone-error").style.display = "block";
        errors = true;
    }

    if (!email || !validateEmail(email)) {
        document.getElementById("email-error").innerText = "Email inválido.";
        document.getElementById("email-error").style.display = "block";
        errors = true;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = users.some(u => u.email === email);
    const phoneExists = users.some(u => u.telefone === telefone);

    if (emailExists) {
        document.getElementById("email-error").innerText = "Este email já está em uso.";
        document.getElementById("email-error").style.display = "block";
        errors = true;
    }

    if (phoneExists) {
        document.getElementById("telefone-error").innerText = "Este número de telefone já está em uso.";
        document.getElementById("telefone-error").style.display = "block";
        errors = true;
    }

    
    if (password !== confirmPassword) {
        document.getElementById("confirm-password-error").innerText = "As senhas não coincidem.";
        document.getElementById("confirm-password-error").style.display = "block";
        errors = true;
    }

    if (errors) {
        return;
    }

    const newUser = { nome, telefone, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    sessionStorage.setItem("user", JSON.stringify(newUser));
    localStorage.setItem("user", JSON.stringify(newUser));

    window.location.href = "index.html";
}

function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
}
