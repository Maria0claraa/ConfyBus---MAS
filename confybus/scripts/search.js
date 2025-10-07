
function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    departureCity: params.get('departureCity'),
    arrivalCity: params.get('arrivalCity'),
    departureDate: params.get('departureDate'),
    returnDate: params.get('returnDate'),
  };
}

const trips = [
  {
    "departure": "Faro",
    "arrival": "Lisboa",
    "departureTime": "07:30",
    "arrivalTime": "11:00",
    "price": 20
  },
  {
    "departure": "Faro",
    "arrival": "Lisboa",
    "departureTime": "13:00",
    "arrivalTime": "16:30",
    "price": 20
  },
  {
    "departure": "Faro",
    "arrival": "Lisboa",
    "departureTime": "17:30",
    "arrivalTime": "21:00",
    "price": 20
  },
  {
    "departure": "Faro",
    "arrival": "Aveiro",
    "departureTime": "06:00",
    "arrivalTime": "12:00",
    "price": 30
  },
  {
    "departure": "Faro",
    "arrival": "Aveiro",
    "departureTime": "12:30",
    "arrivalTime": "18:30",
    "price": 30
  },
  {
    "departure": "Faro",
    "arrival": "Aveiro",
    "departureTime": "17:00",
    "arrivalTime": "23:00",
    "price": 30
  },
  {
    "departure": "Faro",
    "arrival": "Porto",
    "departureTime": "05:30",
    "arrivalTime": "13:30",
    "price": 40
  },
  {
    "departure": "Faro",
    "arrival": "Porto",
    "departureTime": "10:30",
    "arrivalTime": "18:30",
    "price": 40
  },
  {
    "departure": "Faro",
    "arrival": "Porto",
    "departureTime": "15:30",
    "arrivalTime": "23:30",
    "price": 40
  },
  {
    "departure": "Faro",
    "arrival": "Coimbra",
    "departureTime": "07:00",
    "arrivalTime": "13:00",
    "price": 25
  },
  {
    "departure": "Faro",
    "arrival": "Coimbra",
    "departureTime": "13:30",
    "arrivalTime": "19:30",
    "price": 25
  },
  {
    "departure": "Faro",
    "arrival": "Coimbra",
    "departureTime": "18:00",
    "arrivalTime": "00:00",
    "price": 25
  },
  {
    "departure": "Lisboa",
    "arrival": "Faro",
    "departureTime": "08:00",
    "arrivalTime": "11:30",
    "price": 20
  },
  {
    "departure": "Lisboa",
    "arrival": "Faro",
    "departureTime": "14:00",
    "arrivalTime": "17:30",
    "price": 20
  },
  {
    "departure": "Lisboa",
    "arrival": "Faro",
    "departureTime": "18:00",
    "arrivalTime": "21:30",
    "price": 20
  },
  {
    "departure": "Lisboa",
    "arrival": "Aveiro",
    "departureTime": "07:30",
    "arrivalTime": "12:00",
    "price": 25
  },
  {
    "departure": "Lisboa",
    "arrival": "Aveiro",
    "departureTime": "12:30",
    "arrivalTime": "17:00",
    "price": 25
  },
  {
    "departure": "Lisboa",
    "arrival": "Aveiro",
    "departureTime": "16:30",
    "arrivalTime": "21:00",
    "price": 25
  },
  {
    "departure": "Lisboa",
    "arrival": "Porto",
    "departureTime": "08:00",
    "arrivalTime": "13:00",
    "price": 30
  },
  {
    "departure": "Lisboa",
    "arrival": "Porto",
    "departureTime": "11:00",
    "arrivalTime": "16:00",
    "price": 30
  },
  {
    "departure": "Lisboa",
    "arrival": "Porto",
    "departureTime": "15:30",
    "arrivalTime": "20:30",
    "price": 30
  },
  {
    "departure": "Lisboa",
    "arrival": "Coimbra",
    "departureTime": "08:00",
    "arrivalTime": "11:00",
    "price": 15
  },
  {
    "departure": "Lisboa",
    "arrival": "Coimbra",
    "departureTime": "12:00",
    "arrivalTime": "15:00",
    "price": 15
  },
  {
    "departure": "Lisboa",
    "arrival": "Coimbra",
    "departureTime": "16:30",
    "arrivalTime": "19:30",
    "price": 15
  },
  {
    "departure": "Aveiro",
    "arrival": "Faro",
    "departureTime": "06:00",
    "arrivalTime": "12:00",
    "price": 30
  },
  {
    "departure": "Aveiro",
    "arrival": "Faro",
    "departureTime": "12:30",
    "arrivalTime": "18:30",
    "price": 30
  },
  {
    "departure": "Aveiro",
    "arrival": "Faro",
    "departureTime": "18:00",
    "arrivalTime": "00:00",
    "price": 30
  },
  {
    "departure": "Aveiro",
    "arrival": "Lisboa",
    "departureTime": "08:00",
    "arrivalTime": "12:30",
    "price": 25
  },
  {
    "departure": "Aveiro",
    "arrival": "Lisboa",
    "departureTime": "13:00",
    "arrivalTime": "17:30",
    "price": 25
  },
  {
    "departure": "Aveiro",
    "arrival": "Lisboa",
    "departureTime": "17:30",
    "arrivalTime": "22:00",
    "price": 25
  },
  {
    "departure": "Aveiro",
    "arrival": "Porto",
    "departureTime": "07:00",
    "arrivalTime": "09:00",
    "price": 10
  },
  {
    "departure": "Aveiro",
    "arrival": "Porto",
    "departureTime": "11:00",
    "arrivalTime": "13:00",
    "price": 10
  },
  {
    "departure": "Aveiro",
    "arrival": "Porto",
    "departureTime": "16:00",
    "arrivalTime": "18:00",
    "price": 10
  },
  {
    "departure": "Aveiro",
    "arrival": "Coimbra",
    "departureTime": "08:00",
    "arrivalTime": "09:30",
    "price": 8
  },
  {
    "departure": "Aveiro",
    "arrival": "Coimbra",
    "departureTime": "12:30",
    "arrivalTime": "14:00",
    "price": 8
  },
  {
    "departure": "Aveiro",
    "arrival": "Coimbra",
    "departureTime": "17:00",
    "arrivalTime": "18:30",
    "price": 8
  },
  {
    "departure": "Porto",
    "arrival": "Faro",
    "departureTime": "05:30",
    "arrivalTime": "13:30",
    "price": 40
  },
  {
    "departure": "Porto",
    "arrival": "Faro",
    "departureTime": "11:00",
    "arrivalTime": "19:00",
    "price": 40
  },
  {
    "departure": "Porto",
    "arrival": "Faro",
    "departureTime": "16:30",
    "arrivalTime": "00:30",
    "price": 40
  },
  {
    "departure": "Porto",
    "arrival": "Lisboa",
    "departureTime": "07:00",
    "arrivalTime": "12:00",
    "price": 30
  },
  {
    "departure": "Porto",
    "arrival": "Lisboa",
    "departureTime": "11:30",
    "arrivalTime": "16:30",
    "price": 30
  },
  {
    "departure": "Porto",
    "arrival": "Lisboa",
    "departureTime": "16:00",
    "arrivalTime": "21:00",
    "price": 30
  },
  {
    "departure": "Porto",
    "arrival": "Aveiro",
    "departureTime": "07:30",
    "arrivalTime": "09:30",
    "price": 10
  },
  {
    "departure": "Porto",
    "arrival": "Aveiro",
    "departureTime": "13:00",
    "arrivalTime": "15:00",
    "price": 10
  },
  {
    "departure": "Porto",
    "arrival": "Aveiro",
    "departureTime": "17:30",
    "arrivalTime": "19:30",
    "price": 10
  },
  {
    "departure": "Porto",
    "arrival": "Coimbra",
    "departureTime": "08:00",
    "arrivalTime": "11:00",
    "price": 15
  },
  {
    "departure": "Porto",
    "arrival": "Coimbra",
    "departureTime": "12:30",
    "arrivalTime": "15:30",
    "price": 15
  },
  {
    "departure": "Porto",
    "arrival": "Coimbra",
    "departureTime": "17:00",
    "arrivalTime": "20:00",
    "price": 15
  },
  {
    "departure": "Coimbra",
    "arrival": "Faro",
    "departureTime": "06:30",
    "arrivalTime": "12:30",
    "price": 30
  },
  {
    "departure": "Coimbra",
    "arrival": "Faro",
    "departureTime": "13:00",
    "arrivalTime": "19:00",
    "price": 30
  },
  {
    "departure": "Coimbra",
    "arrival": "Faro",
    "departureTime": "18:30",
    "arrivalTime": "00:30",
    "price": 30
  },
  {
    "departure": "Coimbra",
    "arrival": "Lisboa",
    "departureTime": "08:00",
    "arrivalTime": "10:30",
    "price": 15
  },
  {
    "departure": "Coimbra",
    "arrival": "Lisboa",
    "departureTime": "12:30",
    "arrivalTime": "15:00",
    "price": 15
  },
  {
    "departure": "Coimbra",
    "arrival": "Lisboa",
    "departureTime": "16:30",
    "arrivalTime": "19:00",
    "price": 15
  },
  {
    "departure": "Coimbra",
    "arrival": "Aveiro",
    "departureTime": "07:30",
    "arrivalTime": "09:00",
    "price": 8
  },
  {
    "departure": "Coimbra",
    "arrival": "Aveiro",
    "departureTime": "12:00",
    "arrivalTime": "13:30",
    "price": 8
  },
  {
    "departure": "Coimbra",
    "arrival": "Aveiro",
    "departureTime": "17:00",
    "arrivalTime": "18:30",
    "price": 8
  },
  {
    "departure": "Coimbra",
    "arrival": "Porto",
    "departureTime": "08:00",
    "arrivalTime": "11:00",
    "price": 15
  },
  {
    "departure": "Coimbra",
    "arrival": "Porto",
    "departureTime": "13:00",
    "arrivalTime": "16:00",
    "price": 15
  },
  {
    "departure": "Coimbra",
    "arrival": "Porto",
    "departureTime": "18:00",
    "arrivalTime": "21:00",
    "price": 15
  }
];


function displaySearchResults() {
  console.log("displaySearchResults function executed");

  const { departureCity, arrivalCity, departureDate, returnDate } = getQueryParams();

  const resultsContainer = document.getElementById("searchResults");

  if (departureCity && arrivalCity && departureDate) {
    const filteredTrips = trips.filter(
      (trip) =>
        trip.departure === departureCity && trip.arrival === arrivalCity
    );

    if (filteredTrips.length > 0) {
      let resultsHTML = `
<div class="search-summary-container">
  <div class="search-summary-item">
    <span class="icon"><i class="fas fa-map-marker-alt"></i>
    <span class="label">Ponto de Partida</span> </span>
    <span class="value">${departureCity}</span>
  </div>
  <div class="search-summary-separator">
    <i class="fas fa-arrow-right"></i>
  </div>
  <div class="search-summary-item">
    <span class="icon"><i class="fas fa-map-marker-alt"></i>
    <span class="label">Ponto de Chegada</span> </span>
    <span class="value">${arrivalCity}</span>
  </div>
  <div class="search-summary-item">
    <span class="icon"><i class="fas fa-calendar-alt"></i>
    <span class="label">Data de Ida</span> </span>
    <span class="value">${departureDate}</span>
  </div>
  ${returnDate ? `
  <div class="search-summary-item">
    <span class="icon"><i class="fas fa-calendar-alt"></i>
    <span class="label">Data de Regresso</span> </span>
    <span class="value">${returnDate}</span>
  </div>
  ` : ''}
</div>

      `;

      filteredTrips.forEach((trip) => {
        const duration = calculateDuration(trip.departureTime, trip.arrivalTime);
        resultsHTML += `
          <div class="trip-card row align-items-center shadow-sm mb-3 p-3 bg-white">
            <div class="col-md-2 text-center">
              <strong>${trip.departureTime}h</strong>
              <p class="mb-0">${trip.departure}</p>
            </div>
            <div class="col-md-2 text-center">
              <p class="mb-0 text-muted">${duration}</p>
            </div>
            <div class="col-md-2 text-center">
              <strong>${trip.arrivalTime}h</strong>
              <p class="mb-0">${trip.arrival}</p>
            </div>
            <div class="col-md-2 text-center">
              <p class="fw-bold">${trip.price.toFixed(2)}€</p>
            </div>
            <div class="col-md-2 text-center">
              <button class="btn btn-secondary" onclick='redirectToPaymentPage(${JSON.stringify(trip)})'>Selecionar</button>
            </div>
          </div>
        `;
      });

      resultsHTML += "</div>";
      resultsContainer.innerHTML = resultsHTML;
    } else {
      resultsContainer.innerHTML = `
        <p class="text-danger">Nenhuma viagem encontrada para os critérios de pesquisa fornecidos.</p>
      `;
    }
  } else {
    resultsContainer.innerHTML = `
      <p class="text-danger">Por favor, preencha todos os dados na pesquisa.</p>
    `;
  }
}

function calculateDuration(startTime, endTime) {
  const [startHours, startMinutes] = startTime.split(":").map(Number);
  const [endHours, endMinutes] = endTime.split(":").map(Number);

  let durationHours = endHours - startHours;
  let durationMinutes = endMinutes - startMinutes;

  if (durationMinutes < 0) {
    durationMinutes += 60;
    durationHours -= 1;
  }

  if (durationHours < 0) {
    durationHours += 24;
  }

  return `${durationHours}h${durationMinutes.toString().padStart(2, "0")}m`;
}


function requireLogin() {
  if (!sessionStorage.getItem("user")) {
    alert("Por favor, faça login para continuar.");
    
    sessionStorage.setItem("redirectAfterLogin", window.location.href);

    const loginModalElement = document.getElementById('loginModal');
    if (loginModalElement) {
      const loginModal = bootstrap.Modal.getOrCreateInstance(loginModalElement); 
      loginModal.show();
    } else {
      console.error("Login modal not found. Please ensure the modal is present in the HTML.");
    }
  }
}


function redirectToPaymentPage(viagemSelecionada) {
  const user = JSON.parse(sessionStorage.getItem("user"));
    if (!user) {
        alert("Você precisa de efetuar login para selecionar uma viagem.");
  
        return;
      }

viagemSelecionada.departureDate = getQueryParams().departureDate;
  localStorage.setItem("viagemSelecionada", JSON.stringify(viagemSelecionada));
  window.location.href = "pagar_viagem.html";
}