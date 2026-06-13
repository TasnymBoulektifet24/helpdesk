const form = document.getElementById("ticketForm");
const ticketsDiv = document.getElementById("tickets");

// CREATE TICKET
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");
  if (!token) {
    alert("Veuillez vous connecter");
    return;
  }

  const formData = new FormData();
  formData.append("title", document.getElementById("title").value);
  formData.append("description", document.getElementById("desc").value);

  const file = document.getElementById("file").files[0];
  if (file) {
    formData.append("file", file);
  }

  const res = await fetch("http://localhost:3000/api/tickets", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token
    },
    body: formData
  });

  if (res.ok) {
    alert("Ticket créé ✅");
    form.reset();
    loadTickets();
  } else {
    alert("Erreur création ticket ❌");
  }
});

// LOAD TICKETS
async function loadTickets() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/tickets", {
    headers: {
      Authorization: "Bearer " + token
    }
  });

  const tickets = await res.json();
  ticketsDiv.innerHTML = "";

  tickets.forEach(t => {
    ticketsDiv.innerHTML += `
      <div class="ticket">
        <h4>${t.title}</h4>
        <p>${t.description}</p>

        <small>Status: <b>${t.status || "Nouveau"}</b></small><br>

        ${t.response ? `
          <div style="
            margin-top:10px;
            padding:10px;
            background:#e6f0ff;
            border-left:4px solid #4e54c8;
            border-radius:8px;
          ">
            <b>Réponse admin:</b><br>
            ${t.response}
          </div>
        ` : ""}

        <br><br>

        <button onclick="deleteTicket(${t.id})">Supprimer</button>
        <hr>
      </div>
    `;
  });
}

// DELETE
async function deleteTicket(id) {
  const token = localStorage.getItem("token");

  if (!confirm("Tu es sûr de supprimer ce ticket ?")) return;

  const res = await fetch(
    "http://localhost:3000/api/tickets/" + id,
    {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + token
      }
    }
  );

  if (res.ok) {
    alert("Ticket supprimé ✅");
    loadTickets();
  } else {
    alert("Erreur suppression ❌");
  }
}

// Page load
loadTickets();
