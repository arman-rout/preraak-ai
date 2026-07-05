// Base URL of the REST API. Since the frontend is served by the same Spring
// Boot app (static resources), a relative path works. If you later move the
// frontend to its own dev server, change this to e.g. "http://localhost:8080/api".
const API_BASE = "/api";

const statusEl = document.getElementById("status");
const formEl = document.getElementById("student-form");
const formMessageEl = document.getElementById("form-message");
const tbody = document.getElementById("students-body");

// ---- Health check ----
async function checkHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error("Backend responded with " + res.status);
    const data = await res.json();
    statusEl.textContent = `Backend connected (status: ${data.status})`;
  } catch (err) {
    statusEl.textContent = "Backend not reachable. Is the Spring Boot app running?";
    console.error(err);
  }
}

// ---- Load students ----
async function loadStudents() {
  try {
    const res = await fetch(`${API_BASE}/students`);
    if (!res.ok) throw new Error("Failed to load students");
    const students = await res.json();
    renderStudents(students);
  } catch (err) {
    console.error(err);
  }
}

function renderStudents(students) {
  tbody.innerHTML = "";
  students.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${escapeHtml(s.name)}</td>
      <td>${escapeHtml(s.email)}</td>
      <td>${escapeHtml(s.collegeName ?? "")}</td>
      <td><button class="delete-btn" data-id="${s.id}">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => deleteStudent(btn.dataset.id));
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ---- Create student ----
formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  formMessageEl.textContent = "";

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    collegeName: document.getElementById("collegeName").value.trim(),
  };

  try {
    const res = await fetch(`${API_BASE}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const err = await res.json();
      formMessageEl.textContent = Object.values(err).join(", ") || "Failed to add student.";
      return;
    }

    formEl.reset();
    await loadStudents();
  } catch (err) {
    formMessageEl.textContent = "Network error — is the backend running?";
    console.error(err);
  }
});

// ---- Delete student ----
async function deleteStudent(id) {
  try {
    await fetch(`${API_BASE}/students/${id}`, { method: "DELETE" });
    await loadStudents();
  } catch (err) {
    console.error(err);
  }
}

// ---- Init ----
checkHealth();
loadStudents();
