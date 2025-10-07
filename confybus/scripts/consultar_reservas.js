let tripsTodas = JSON.parse(localStorage.getItem("trips")) || [];
let trips = [];
let user = JSON.parse(localStorage.getItem("user")) || {};
console.log(user.email);
for (let i = 0; i < tripsTodas.length; i++) {
  if (user.email === tripsTodas[i].userEmail){
    trips.push(tripsTodas[i]);
  }
}

console.log(trips);

let currentIndex = 0;

const card = document.getElementById("card");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function updateCard(index) {
  if (trips.length === 0) {
      card.innerHTML = `
          <div class="text-center mt-5">
              <img src="imagens/image6.png" alt="No Reservations" style="max-width: 150px; margin-bottom: 20px;">
              <h3 class="mt-3" style="color: #666;">Ainda não tem nenhuma reserva!</h3>
              <p style="color: #888; max-width: 700px; margin: 0 auto;">
                  Parece que ainda não planeou a sua próxima viagem connosco. Está na hora de explorar novos destinos e começar a sua jornada com a ConfyBus! 
                  <a href="index.html" style="text-decoration: underline; color: rgb(78, 126, 177);">Reserve agora</a>
              </p>
          </div>
      `;
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
      return;
  }

  const trip = trips[index];

  if (!trip.selectedSeats || trip.selectedSeats.length === 0) {
    trip.selectedSeats = assignRandomSeats(trip.numPassageiros);
      trips[index] = trip; // Update trips with the assigned seat
      localStorage.setItem("trips", JSON.stringify(trips));
  }

  card.innerHTML = `
      <div class="ticket-container mx-auto shadow-sm" style="max-width: 700px; margin-top:-10%; border-radius: 10px; background-color: #fff; overflow: hidden; border: 1px;">
          <!-- Top Section -->
          <div class="ticket-header text-center" style="background-color:rgb(44, 91, 141); color: #fff; padding: 13px 0;">
              <h5 class="mb-0 fw-bold">ConfyBus</h5>
          </div>
          <!-- Ticket Content -->
          <div class="ticket-content px-4 py-3">
              <h5 class="card-title text-center fw-bold mb-3" style="color:rgb(42, 65, 88);">
                    ${trip.departure} ➜ ${trip.arrival}
                </h5>
                <h6 class="card-title text-center" style="color:rgb(121, 121, 121);font-size: 1.1rem; margin-top: -10px;">
                ${trip.departureDate} </h6>
                <hr class="dashed-line" style="border-top: 2px dashed ; margin: 15px 0;">

              <div class="row mb-3">
                  <div class="col-6 text-left">
                      <p><strong>Hora de Partida:</strong> ${trip.departureTime} h</p>
                      <p><strong>Nº Passageiros:</strong> ${trip.numPassageiros}</p>
                      
                  </div>
                  <div class="col-6 text-left">
                     <!-- <p><strong>Preço Total:</strong> €${trip.totalPrice}</p>-->
                     <p><strong>Hora de Chegada:</strong> ${trip.arrivalTime} h</p>
                      <p><strong>Lugar:</strong> ${trip.selectedSeats.join(", ")}</p>
                  </div>
              </div>
              <div class="text-center">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?data=Trip%20from%20${trip.departure}%20to%20${trip.arrival}&size=100x100" 
                       alt="QR Code" style="max-width: 100px;">
              </div>
          </div>
          <!-- Bottom Section -->
          <div class="ticket-footer text-center p-2">
              <button class="btn btn-danger" onclick="cancelReservation(${index})">Cancelar Reserva</button>
          </div>
      </div>
  `;

  prevBtn.style.display = "inline-block";
  nextBtn.style.display = "inline-block";
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === trips.length - 1;
}


function assignRandomSeats(numPassageiros) {
    const rows = ["A", "B", "C", "D"]; // Rows in the bus
    const totalSeats = 12; // Seats per row
    const allSeats = [];

    // Generate all possible seat combinations
    for (const row of rows) {
        for (let seatNumber = 1; seatNumber <= totalSeats; seatNumber++) {
            allSeats.push(`${row}${seatNumber}`);
        }
    }

    // Shuffle the seats for random selection
    for (let i = allSeats.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allSeats[i], allSeats[j]] = [allSeats[j], allSeats[i]];
    }

    // Assign seats equal to the number of passengers
    return allSeats.slice(0, numPassageiros);
}



function cancelReservation(index) {
    if (confirm("Tens a certeza que queres cancelar esta reserva?")) {
        trips.splice(index, 1);
        localStorage.setItem("trips", JSON.stringify(trips));

        currentIndex = Math.min(currentIndex, trips.length - 1);
        updateCard(currentIndex);
    }
}

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard(currentIndex);
    }
});

nextBtn.addEventListener("click", () => {
    if (currentIndex < trips.length - 1) {
        currentIndex++;
        updateCard(currentIndex);
    }
});

updateCard(currentIndex);

