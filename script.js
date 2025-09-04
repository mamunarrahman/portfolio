// Contact form submission
document.getElementById("smsForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  fetch("send_sms.php", {
    method: "POST",
    body: JSON.stringify({ name, phone, message }),
    headers: { "Content-Type": "application/json" },
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("statusMsg").innerText = data.message;
      if (data.status === "success") document.getElementById("smsForm").reset();
    })
    .catch((err) => console.error(err));
});

// Admin modal login
function loginAdmin() {
  const username = document.getElementById("adminUser").value;
  const password = document.getElementById("adminPass").value;

  fetch("admin_login.php", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    headers: { "Content-Type": "application/json" },
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("loginStatus").innerText = data.message;
      if (data.status === "success") {
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
        fetchMessages();
      }
    })
    .catch((err) => console.error(err));
}

// Fetch all messages
function fetchMessages() {
  fetch("get_messages.php")
    .then((res) => res.json())
    .then((data) => {
      if (data.status === "success") {
        const tbody = document.querySelector("#messagesTable tbody");
        tbody.innerHTML = "";
        data.data.forEach((msg) => {
          const tr = document.createElement("tr");
          tr.innerHTML = `
                    <td>${msg.id}</td>
                    <td>${msg.name}</td>
                    <td>${msg.phone}</td>
                    <td>${msg.message}</td>
                    <td>${msg.created_at}</td>
                `;
          tbody.appendChild(tr);
        });
      }
    })
    .catch((err) => console.error(err));
}

// Modal toggle
const modal = document.getElementById("adminModal");
const btn = document.getElementById("adminBtn");
const span = document.getElementsByClassName("close")[0];

btn.onclick = () => (modal.style.display = "block");
span.onclick = () => (modal.style.display = "none");
window.onclick = (event) => {
  if (event.target === modal) modal.style.display = "none";
};
