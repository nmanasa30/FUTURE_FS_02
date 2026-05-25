const form = document.getElementById("leadForm");
const leadList = document.getElementById("leadList");

let leads = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const lead = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    status: document.getElementById("status").value,
    notes: document.getElementById("notes").value
  };

  leads.push(lead);

  displayLeads();

  form.reset();
});

function displayLeads() {

  leadList.innerHTML = "";

  leads.forEach((lead, index) => {

    leadList.innerHTML += `
      <div class="lead-card">

        <h3>${lead.name}</h3>

        <p><strong>Email:</strong> ${lead.email}</p>

        <p><strong>Phone:</strong> ${lead.phone}</p>

        <p><strong>Status:</strong> ${lead.status}</p>

        <p><strong>Notes:</strong> ${lead.notes}</p>

        <button class="delete-btn" onclick="deleteLead(${index})">
          Delete
        </button>

      </div>
    `;
  });
}

function deleteLead(index){
  leads.splice(index,1);
  displayLeads();
}