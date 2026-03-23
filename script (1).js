const API = "/api/todos";

async function loadTasks() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${task} 
      <button onclick="deleteTask(${index})">❌</button>`;
    list.appendChild(li);
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: input.value })
  });

  input.value = "";
  loadTasks();
}

async function deleteTask(index) {
  await fetch(`${API}/${index}`, {
    method: "DELETE"
  });
  loadTasks();
}

loadTasks();