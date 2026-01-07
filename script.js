function showCreate() {
  showPage("createCard");
}

function showRecords() {
  showPage("records");
  loadRecords();
}

function showWhatsApp() {
  showPage("whatsapp");
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function openCard(color) {
  document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));
  event.target.classList.add("active");

  const card = document.getElementById("cardForm");
  card.className = `card ${color}`;
}

function saveCard(e) {
  e.preventDefault();
  const inputs = e.target.querySelectorAll("input, select");

  const data = Array.from(inputs).map(i => i.value);

  fetch("/save-card", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(() => alert("Card Saved"));
}

function loadRecords() {
  fetch("/records")
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#recordsTable tbody");
      tbody.innerHTML = "";
      data.forEach(r => {
        const tr = document.createElement("tr");
        r.forEach(v => {
          const td = document.createElement("td");
          td.textContent = v;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
    });
} 