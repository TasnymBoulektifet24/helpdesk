const token = localStorage.getItem("token");

if (!token) {
  alert("Veuillez vous connecter");
  window.location = "login.html";
}

async function loadTickets() {
  const res = await fetch("http://localhost:3000/api/tickets", {
    headers: {
      Authorization: "Bearer " + token
    }
  });

  const tickets = await res.json();
  const container = document.getElementById("tickets");
  container.innerHTML = "";

  tickets.forEach(t => {
    container.innerHTML += `
      <div class="ticket">
        <h4>${t.title}</h4>
        <p>${t.description}</p>

        <small>Status actuel: <b>${t.status || "Nouveau"}</b></small>

        <br><br>

        <label>Changer statut:</label>
        <select id="status-${t.id}">
          <option value="Nouveau" ${t.status==="Nouveau"?"selected":""}>Nouveau</option>
          <option value="En cours" ${t.status==="En cours"?"selected":""}>En cours</option>
          <option value="Résolu" ${t.status==="Résolu"?"selected":""}>Résolu</option>
        </select>

        <br><br>

        <label>Réponse admin:</label>
        <textarea id="response-${t.id}" rows="3">${t.response || ""}</textarea>

        <br><br>

        <button onclick="updateTicket(${t.id})">
          Mettre à jour
        </button>
      </div>
    `;
  });
}

async function updateTicket(id) {
  const newStatus = document.getElementById("status-" + id).value;
  const responseText = document.getElementById("response-" + id).value;

  const res = await fetch(
    "http://localhost:3000/api/tickets/status/" + id,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({
        status: newStatus,
        response: responseText
      })
    }
  );

  if (res.ok) {
    alert("Ticket mis à jour ✅");
    loadTickets();
  } else {
    alert("Erreur ❌");
  }
}

loadTickets();
