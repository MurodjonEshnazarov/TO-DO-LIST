let todo = JSON.parse(localStorage.getItem("todo")) || [];

const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");
const addButton = document.getElementById("addBtn");
const deleteButton = document.getElementById("deleteButton");
const themeToggle = document.getElementById("themeToggle");

document.addEventListener("DOMContentLoaded", () => {
  addButton.addEventListener("click", addTask);

  todoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
  });

  deleteButton.addEventListener("click", () => {
    todo = [];
    saveToLocalStorage();
    displayTask();
  });

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );
  });

  // Load saved theme preference
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  displayTask();
});

function addTask() {
  const newTask = todoInput.value.trim();
  if (newTask === "") return;

  todo.push({
    text: newTask,
    disabled: false,
    createdAt: new Date().toISOString(),
  });

  saveToLocalStorage();
  todoInput.value = "";
  displayTask();
}

function displayTask() {
  todoList.innerHTML = "";
  todo.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <input type="checkbox" ${item.disabled ? "checked" : ""} onchange="toggleTask(${index})" />
      <span class="${item.disabled ? "disabled" : ""}" ondblclick="editTask(${index})">${item.text}</span>
      <small>${new Date(item.createdAt).toLocaleDateString()}</small>
    `;

    todoList.appendChild(li);
  });

  todoCount.textContent = todo.length;
}

function toggleTask(index) {
  todo[index].disabled = !todo[index].disabled;
  saveToLocalStorage();
  displayTask();
}

function editTask(index) {
  const span = todoList.children[index].querySelector("span");
  const input = document.createElement("input");
  input.value = todo[index].text;
  input.className = "input-field";

  input.addEventListener("blur", () => {
    const updatedText = input.value.trim();
    if (updatedText) {
      todo[index].text = updatedText;
      saveToLocalStorage();
    }
    displayTask();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") input.blur();
  });

  span.replaceWith(input);
  input.focus();
}

function saveToLocalStorage() {
  localStorage.setItem("todo", JSON.stringify(todo));
}
