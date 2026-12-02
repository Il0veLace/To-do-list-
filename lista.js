let history = JSON.parse(localStorage.getItem("taskHistory")) || [];

function saveHistory(action, task) {
  let event = {
    action: action,
    task: task,
    date: new Date().toLocaleString(),
  };

  history.push(event);
  localStorage.setItem("taskHistory", JSON.stringify(history));
}

const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    if (task.deleted) return;

    const taskElement = document.createElement("div");
    taskElement.className = "task-card";

    const taskInfo = document.createElement("div");

const taskTitle = document.createElement("h3");
taskTitle.textContent = task.title;

const taskDate = document.createElement("p");
taskDate.className = "task-date";
taskDate.textContent = task.date ||
  new Date(task.id).toLocaleString("fi-FI");

taskInfo.appendChild(taskTitle);
taskInfo.appendChild(taskDate);

taskElement.appendChild(taskInfo);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Poista";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", () => {
      deleteTask(task);
    });

    taskElement.appendChild(deleteButton);

    taskList.appendChild(taskElement);
  });
}

function deleteTask(task) {
  task.deleted = true;

  saveTasks();
  saveHistory("Poistettu", task.title);
  displayTasks();
}

function addTask() {
  const title = taskInput.value.trim();

  if (title === "") return;

  const task = {
    id: Date.now(),
    title: title,
    deleted: false,
  date: new Date().toLocaleString("fi-FI", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  }),
  };

  tasks.push(task);

  saveTasks();
  saveHistory("Lisätty", task.title);
  displayTasks();

  taskInput.value = "";
}

addButton.addEventListener("click", addTask);

displayTasks();