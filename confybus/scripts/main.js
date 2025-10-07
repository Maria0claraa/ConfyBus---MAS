function insertLoginModal() {
    const modal = '<div class="modal fade" id="loginModal" tabindex="-1" aria-labelledby="loginModalLabel" aria-hidden="true"><div class="modal-dialog"><div class="modal-content"><div class="modal-header"><h5 class="modal-title" id="loginModalLabel">Faz login na tua conta</h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body"><form id="loginForm"><div class="mb-3"><label for="email" class="form-label">Email:</label><input type="email" class="form-control" id="email" placeholder="Insira o seu email"></div><div class="mb-3"><label for="password" class="form-label">Password:</label><input type="password" class="form-control" id="password" placeholder="Insira a sua Password"></div></form><p class="text-center mt-3">Não tens conta?<a href="criar_conta.html" class="text-decoration-underline">Cria uma.</a></p></div><div class="modal-footer"><button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fechar</button><button type="submit"  onclick="login()" class="btn btn-primary">Sign In</button></div></div></div></div>';
    document.getElementById("myModal").innerHTML = modal;
    
}
function islogged() {
    console.log("islogged function executed"); 

    const userContainer = document.getElementById("user_or_login");
    console.log("oii");

    if (!sessionStorage.getItem("user")) {
        userContainer.innerHTML = `
            <button class="btn btn-secondary d-flex align-items-center px-3 py-2" type="button" data-bs-toggle="modal" data-bs-target="#loginModal">
              <span class="me-2">Login</span>
              <i class="bi bi-person"></i>
            </button>`;
    } else {
        const user = JSON.parse(sessionStorage.getItem("user"));
        userContainer.innerHTML = `
            <button class="btn btn-secondary d-flex align-items-center px-3 py-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#userSidebar">
              <span class="me-2">${user.nome}</span>
              <i class="bi bi-person-circle"></i>
            </button>`;
        
        document.getElementById("userName").textContent = user.nome;
    }
}

//function logout() {
  //  sessionStorage.removeItem("user");
    //window.location.href = "index.html";
//}

  function redirectToSearchPage() {
    const departureCity = document.getElementById("departureCity").value;
    const arrivalCity = document.getElementById("arrivalCity").value;
    const departureDate = document.getElementById("departureDate").value;
    const returnDate = document.getElementById("returnDate").value;

    if (!departureCity || !arrivalCity || !departureDate) {
      alert("Por favor, preencha os campos obrigatórios: Ponto de Partida, Ponto de Chegada e Data de Ida.");
      return;
    }

    const searchURL = `pesquisar_viagens.html?departureCity=${encodeURIComponent(departureCity)}&arrivalCity=${encodeURIComponent(arrivalCity)}&departureDate=${encodeURIComponent(departureDate)}${returnDate ? `&returnDate=${encodeURIComponent(returnDate)}` : ""}`;

    window.location.href = searchURL;
  }



function gerarCamposPassageiros(numPassageiros) {
  const passengerInfoContainer = document.getElementById("informacoesPassageiros");
  
  passengerInfoContainer.innerHTML = "";

  for (let i = 1; i <= numPassageiros; i++) {
      const passengerFields = `
          <div class="row mb-3">
              <div class="col-md-6" style="width: 400px;">
                  <label for="nomeProprio${i}" class="form-label">Nome próprio (Passageiro ${i})</label>
                  <input type="text" class="form-control" id="nomeProprio${i}" placeholder="Insira nome próprio">
              </div>
              <div class="col-md-6" style="width: 400px;">
                  <label for="apelido${i}" class="form-label">Apelido (Passageiro ${i})</label>
                  <input type="text" class="form-control" id="apelido${i}" placeholder="Insira apelido">
              </div>
          </div>
      `;
      passengerInfoContainer.innerHTML += passengerFields;
  }
}

document.getElementById("numPassageiros").addEventListener("change", function () {
  const numPassageiros = parseInt(this.value); 
  gerarCamposPassageiros(numPassageiros);
});

function inicializarPassageiros() {
  gerarCamposPassageiros(1); 
}

window.addEventListener("load", function () {
    islogged();
});

window.addEventListener("load", function () {
    inicializarPassageiros();
});

window.addEventListener("load", function () {
    resetSeatSelection();
});


window.addEventListener("load", function () {
    const doc = this.document.getElementById("trip-details");
    const passengerDropdown = document.getElementById("numPassageiros");

    const viagemSelecionada = JSON.parse(localStorage.getItem("viagemSelecionada"));

    if (!viagemSelecionada) {
        console.error("No trip details found in localStorage.");
        doc.innerHTML = `<p class="text-danger">Nenhuma viagem foi selecionada.</p>`;
        return;
    }

    function renderTripDetails(numPassageiros) {
        const totalPrice = viagemSelecionada.price * numPassageiros;
        

        doc.innerHTML = `
            <div class="card shadow-sm p-3 mb-4" style="border-radius: 10px; background-color: #ffffff; max-width: 500px; margin: 0 auto;">
                <div class="row align-items-center">
                    <!-- Trip Details Column -->
                    <div class="col-6" style="border-right: 1px solid #e0e0e0;">
                        <p class="text-muted mb-1" style="font-size: 0.9rem;">${viagemSelecionada.departureDate}</p>
                        <div class="d-flex align-items-center mb-2">
                            <i class="fas fa-map-marker-alt text-secondary" style="font-size: 1rem;"></i>
                            <p class="mb-0 ms-2 fw-bold" style="font-size: 0.95rem;">${viagemSelecionada.departure}</p>
                            <p class="text-end mb-0 ms-auto" style="font-size: 0.9rem;">${viagemSelecionada.departureTime}h</p>
                        </div>
                        <div class="d-flex align-items-center">
                            <i class="fas fa-map-marker-alt text-secondary" style="font-size: 1rem;"></i>
                            <p class="mb-0 ms-2 fw-bold" style="font-size: 0.95rem;">${viagemSelecionada.arrival}</p>
                            <p class="text-end mb-0 ms-auto" style="font-size: 0.9rem;">${viagemSelecionada.arrivalTime}h</p>
                        </div>
                    </div>

                    <!-- Passenger and Price Column -->
                    <div class="col-6">
                        <div class="d-flex align-items-left mb-3">
                            <i class="fas fa-users text-secondary" style="font-size: 1rem;"></i>
                            <p class="text-muted mb-0 ms-2" style="font-size: 0.85rem;">Passageiros:</p>
                            <h5 class="fw-bold mb-0 ms-2">${numPassageiros}</h5>
                        </div>
                        <div class="d-flex align-items-left">
                            <p class="text-muted mb-0 ms-2" style="font-size: 0.85rem;">Preço Total:</p>
                            <h5 class="fw-bold mb-0 ms-2 text-success">${totalPrice}€</h5>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    let numPassageiros = 1;
    renderTripDetails(numPassageiros);

    if (passengerDropdown) {
        passengerDropdown.addEventListener("change", function (event) {
            numPassageiros = parseInt(event.target.value);
            renderTripDetails(numPassageiros); 
        });
    }
});


let selectedSeats = []; 
let maxSeats = 1; 

document.getElementById("numPassageiros").addEventListener("change", (event) => {
    maxSeats = parseInt(event.target.value);
    resetSeatSelection(); 
});

function openSeatSelection() {
    loadSessionSeats(); 
    document.getElementById("seatContainer").innerHTML = ""; 
    generateSeats(); 
    document.getElementById("seatSelectionModal").style.display = "flex";
}

function closeSeatSelection() {
    document.getElementById("seatSelectionModal").style.display = "none";
}

function generateSeats() {
    const seatContainer = document.getElementById("seatContainer");
    const rows = ["A", "B", "", "C", "D"]; 
    for (let row = 0; row < rows.length; row++) {
        for (let col = 1; col <= 12; col++) {
            if (rows[row] === "") {
                const corredor = document.createElement("div");
                corredor.classList.add("corredor");
                seatContainer.appendChild(corredor);
            } else {
                const seat = document.createElement("div");
                seat.classList.add("seat");
                seat.dataset.seat = `${rows[row]}${col}`;
                seat.textContent = `${rows[row]}${col}`;

                if (reset) {
                    reset = false;
                    selectedSeats = [];
                    for (const seat of document.getElementsByClassName("seat")) {
                        seat.classList.remove("selected");
                    }
                }
                if (selectedSeats.includes(`${rows[row]}${col}`)) {
                    seat.classList.add("selected");
                }

                seat.addEventListener("click", () => toggleSeatSelection(seat));
                seatContainer.appendChild(seat);
            }
        }
        const corredor = document.createElement("div");
        corredor.classList.add("corredor");
        seatContainer.appendChild(corredor);
    }
}

function toggleSeatSelection(seat) {
    const seatId = seat.dataset.seat;
    
    if (selectedSeats.includes(seatId)) {
        selectedSeats = selectedSeats.filter(id => id !== seatId); 
        seat.classList.remove("selected");
    } else if (selectedSeats.length < maxSeats) {
        selectedSeats.push(seatId); 
        seat.classList.add("selected");
    } else {
        const error = document.getElementById("seatError");
        error.style.display = "block";
        setTimeout(() => (error.style.display = "none"), 2000);
    }
    updateSessionSeats();
}

function confirmSeats() {
    if (selectedSeats.length === maxSeats) {
        
        alert(`Lugares selecionados: ${selectedSeats.join(", ")}`);
        localStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
        closeSeatSelection();
    } else {
        alert(`Por favor, selecione exatamente ${maxSeats} lugar(es).`);
    }
}


function updateSessionSeats() {
    sessionStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
}

function loadSessionSeats() {
    const savedSeats = JSON.parse(sessionStorage.getItem("selectedSeats"));
    selectedSeats = savedSeats || [];
}

reset = false;
function resetSeatSelection() {
    console.log("Resetar seleção");
    reset = true;
    for (const seat of document.getElementsByClassName("seat")) {
        seat.classList.remove("selected");
    }
    selectedSeats = [];
    localStorage.removeItem("selectedSeats");
}


function mostrarPagamentoModal() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    const trips = JSON.parse(localStorage.getItem("trips")) || [];
    const viagemSelecionada = JSON.parse(localStorage.getItem("viagemSelecionada"));
    const departure = viagemSelecionada.departure;
    const arrival = viagemSelecionada.arrival;
    const departureTime = viagemSelecionada.departureTime;
    const arrivalTime = viagemSelecionada.arrivalTime;
    const price = viagemSelecionada.price;
    const departureDate = viagemSelecionada.departureDate;

    const passengerInput = document.getElementById("numPassageiros");

    const numPassageiros = passengerInput ? parseInt(passengerInput.value) : 1;

    const totalPrice = price * numPassageiros;
    const selectedSeats = JSON.parse(localStorage.getItem("selectedSeats"));

    viagem = {
        departure,
        arrival,
        departureTime,
        arrivalTime,
        departureDate,
        price,
        totalPrice,
        selectedSeats,
        numPassageiros,
        userEmail: user.email 
    };

    trips.push(viagem);
    localStorage.setItem("trips", JSON.stringify(trips));

    const pontosElement = document.getElementById("pontosTotal");
    if (pontosElement) {
        pontosElement.textContent = totalPrice;
    }

    const pagamentoModal = new bootstrap.Modal(document.getElementById('pagamentoModal'));
    pagamentoModal.show();
}

function loadUserReservations() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    const trips = JSON.parse(localStorage.getItem("trips")) || [];
    const userTrips = trips.filter(trip => trip.userEmail === user.email);

    const reservationContainer = document.getElementById("reservationContainer");
    reservationContainer.innerHTML = "";

    if (userTrips.length === 0) {
        reservationContainer.innerHTML = "<p>Você não possui reservas ainda.</p>";
        return;
    }

    userTrips.forEach(trip => {
        const tripElement = document.createElement("div");
        tripElement.classList.add("reservation-item");
        tripElement.innerHTML = `
            <p><strong>De:</strong> ${trip.departure}</p>
            <p><strong>Para:</strong> ${trip.arrival}</p>
            <p><strong>Hora de Ida:</strong> ${trip.departureTime}</p>
            <p><strong>Hora de Regresso:</strong> ${trip.arrivalTime}</p>
            <p><strong>Preço:</strong> ${trip.price}€</p>
            <p><strong>Preço Total:</strong> ${trip.totalPrice}€</p>
            <p><strong>Nº Passageiros:</strong> ${trip.numPassageiros}</p>
            <p><strong>Lugares:</strong> ${trip.selectedSeats.join(", ")}</p>
        `;
        reservationContainer.appendChild(tripElement);
    });
}
