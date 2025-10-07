function criarConta(event) {
    event.preventDefault(); 

    const nome = document.getElementById("nome");
    const telefone = document.getElementById("telefone");
    const email = document.getElementById("e_mail");
    const password = document.getElementById("pass_word");
    const confirmPassword = document.getElementById("confirm-password");

    let errors = false;

    if (!nome.value.trim()) {
        setInvalid(nome, "Nome é obrigatório.");
        errors = true;
    } else if (nome.value.length < 3) {
        setInvalid(nome, "O nome deve ter pelo menos 3 caracteres.");
        errors = true;
    } else {
        setValid(nome);
    }

    if (!telefone.value.trim()) {
        setInvalid(telefone, "O número de telefone é obrigatório.");
        errors = true;
    } else if (telefone.value.length !== 9 || !/^\d+$/.test(telefone.value)) {
        setInvalid(telefone, "O número de telefone deve ter 9 dígitos.");
        errors = true;
    } else {
        setValid(telefone);
    }

    if (!email.value.trim()) {
        setInvalid(email, "O email é obrigatório.");
        errors = true;
    } else if (!validateEmail(email.value)) {
        setInvalid(email, "Insira um email válido.");
        errors = true;
    } else {
        setValid(email);
    }

    if (!password.value.trim()) {
        setInvalid(password, "A password é obrigatória.");
        errors = true;
    } 
    else {
        setValid(password);
    }

    if (!confirmPassword.value.trim()) {
        setInvalid(confirmPassword, "A confirmação da password é obrigatória.");
        errors = true;
    } else if (password.value !== confirmPassword.value) {
        setInvalid(confirmPassword, "As passwords não coincidem.");
        errors = true;
    } else {
        setValid(confirmPassword);
    }

    if (errors) {
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = users.some(u => u.email === email.value);
    const phoneExists = users.some(u => u.telefone === telefone.value);

    if (emailExists) {
        setInvalid(email, "Este email já está em uso.");
        return;
    }

    if (phoneExists) {
        setInvalid(telefone, "Este número de telefone já está em uso.");
        return;
    }

    const newUser = { nome: nome.value, telefone: telefone.value, email: email.value, password: password.value };
    localStorage.setItem("user", JSON.stringify(newUser));

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));


    window.location.href = "index.html";
}

function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
}

function setInvalid(input, message) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    const errorElement = input.nextElementSibling;
    if (errorElement) {
        errorElement.innerText = message;
        errorElement.style.display = "block";
    }
}

function setValid(input) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    const errorElement = input.nextElementSibling;
    if (errorElement) {
        errorElement.style.display = "none";
    }
}