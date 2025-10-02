let tasks = [];

const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const taskList = document.getElementById("task-list");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const task = taskInput.value;
  const dueDate = dateInput.value;

  const newTask = {
    id: Date.now(),
    task,
    dueDate,
    completed: false
  };

  tasks.push(newTask);
  renderTasks(tasks);

  taskInput.value = "";
  dateInput.value = "";
});

function renderTasks(taskArray) {
  taskList.innerHTML = "";

  if (taskArray.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found</td></tr>`;
    return;
  }

  taskArray.forEach(t => {
    const row = document.createElement("tr");
    if (t.completed) row.classList.add("completed");

    row.innerHTML = `
      <td>${t.task}</td>
      <td>${t.dueDate}</td>
      <td>${t.completed ? "Completed" : "Active"}</td>
      <td>
        <button onclick="toggleTask(${t.id})">✔</button>
        <button onclick="deleteTask(${t.id})">✖</button>
      </td>
    `;
    taskList.appendChild(row);
  });
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  renderTasks(tasks);
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks(tasks);
}

function deleteAllTasks() {
  tasks = [];
  renderTasks(tasks);
}

function filterTasks(filter) {
  if (filter === "all") {
    renderTasks(tasks);
  } else if (filter === "active") {
    renderTasks(tasks.filter(t => !t.completed));
  } else if (filter === "completed") {
    renderTasks(tasks.filter(t => t.completed));
  }
}
