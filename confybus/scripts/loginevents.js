const predefinedUsers = [
    { email: "professor@gmail.com", password: "123", nome: "Professor" },
    { email: "aluno@ua.pt", password: "abc", nome: "Aluno" }
  ];

function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    const allUsers = [...predefinedUsers, ...users];

    const user = allUsers.find(u => u.email === email && u.password === password);


    if (!user) {
        alert("Email ou password incorretos!");
        return;
    }

    sessionStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("user", JSON.stringify(user));

    const redirectURL = sessionStorage.getItem("redirectAfterLogin") || window.location.href;
    sessionStorage.removeItem("redirectAfterLogin");
    window.location.href = redirectURL;
}



function logout() {
    sessionStorage.removeItem("user");
    window.location.href = "index.html";
    localStorage.removeItem("user");
}

