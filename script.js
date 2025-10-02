const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

// Attach button events
function attachEvents() {
  taskList.querySelectorAll(".completeBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.parentElement.previousElementSibling.classList.toggle("completed");
      saveTasks();
    });
  });

  taskList.querySelectorAll(".deleteBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.parentElement.parentElement.remove();
      saveTasks();
    });
  });
}

// Add task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";
  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button class="btn btn-success btn-sm me-2 completeBtn">✔</button>
      <button class="btn btn-danger btn-sm deleteBtn">✖</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = "";

  attachEvents();
  saveTasks();
});


// Load tasks on refresh
window.onload = () => {
  taskList.innerHTML = localStorage.getItem("tasks") || "";
  attachEvents();
};
