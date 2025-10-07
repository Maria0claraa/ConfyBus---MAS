
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");

    form.addEventListener("submit", function (event) {
        // Limpa mensagens de erro anteriores
        removeErrorMessages();

        let valid = true;

        // Validação do campo de email (username)
        if (username.value.trim() === "") {
            showError(username, "O campo Email é obrigatório.");
            valid = false;
        } else if (!username.value.includes("@")) {
            showError(username, "O Email deve conter o caractere '@'.");
            valid = false;
        }

        // Validação do campo de password
        if (password.value.trim() === "") {
            showError(password, "O campo Password é obrigatório.");
            valid = false;
        }

        if (!valid) {
            event.preventDefault(); // Impede o envio do formulário se não for válido
        }
    });

    function showError(input, message) {
        // Cria um elemento de erro
        const error = document.createElement("div");
        error.className = "error-message";
        error.textContent = message;
        // Adiciona o erro após o campo
        input.parentNode.insertBefore(error, input.nextSibling);
    }

    function removeErrorMessages() {
        const errors = document.querySelectorAll(".error-message");
        errors.forEach(function (error) {
            error.remove();
        });
    }
});
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");

    form.addEventListener("submit", function (event) {
        removeErrorMessages();

        let valid = true;

        // Validate email field
        if (username.value.trim() === "") {
            showError(username, "The Email field is required.");
            valid = false;
        } else if (!username.value.includes("@")) {
            showError(username, "The Email must contain the '@' character.");
            valid = false;
        }

        // Validate password field
        if (password.value.trim() === "") {
            showError(password, "The Password field is required.");
            valid = false;
        }

        if (!valid) {
            // If not valid, prevent form submission
            event.preventDefault();
        } else {
            // If valid, prevent normal submission to show a message and then redirect
            event.preventDefault();

            // Show a welcome message to the user
            showWelcomeMessage(username.value);

            // Redirect to another page after 2 seconds
            setTimeout(function () {
                window.location.href = "dashboard.html"; // Replace with your target page
            }, 2000);
        }
    });

    function showError(input, message) {
        const error = document.createElement("div");
        error.className = "error-message";
        error.textContent = message;
        input.parentNode.insertBefore(error, input.nextSibling);
    }

    function removeErrorMessages() {
        const errors = document.querySelectorAll(".error-message");
        errors.forEach(function (error) {
            error.remove();
        });
    }

    function showWelcomeMessage(userEmail) {
        // Create a container for the message if not present
        let msgContainer = document.querySelector(".message-container");
        if (!msgContainer) {
            msgContainer = document.createElement("div");
            msgContainer.className = "message-container";
            document.body.appendChild(msgContainer);
        }
        msgContainer.textContent = "Welcome, " + userEmail + "! Redirecting...";
        msgContainer.style.color = "green";
        msgContainer.style.fontSize = "1.2em";
        msgContainer.style.marginTop = "20px";
        msgContainer.style.textAlign = "center";
    }
});
