const API = "/api/todos";

async function loadTasks() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("taskList");
  const emptyState = document.getElementById("emptyState");
  list.innerHTML = "";

  if (data.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  data.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
      <span class="task-text">${task}</span>
      <button class="delete-btn" onclick="deleteTask(${index})">🗑️</button>
    `;
    list.appendChild(li);
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");
  const taskValue = input.value.trim();

  if (!taskValue) {
    alert("Please enter a task!");
    return;
  }

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: taskValue })
  });

  input.value = "";
  input.focus();
  loadTasks();
}

async function deleteTask(index) {
  await fetch(`${API}/${index}`, {
    method: "DELETE"
  });
  loadTasks();
}

// Allow Enter key to add task
document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      addTask();
    }
  });
  loadTasks();
});