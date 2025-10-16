// In-memory storage (replace with localStorage in your own environment)
let currentFilter = "all";

// Load from localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const filterBtns = document.querySelectorAll(".filter-btn");
const statsText = document.getElementById("statsText");

// Add todo
function addTodo() {
  const text = todoInput.value.trim();
  if (text === "") return;

  const todo = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  todos.push(todo);
  todoInput.value = "";
  renderTodos();
}

// Delete todo
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
}

// Toggle todo completion
function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    renderTodos();
  }
}

// Set filter
function setFilter(filter) {
  currentFilter = filter;
  filterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  renderTodos();
}

// Get filtered todos
function getFilteredTodos() {
  if (currentFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  } else if (currentFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

// Update stats
function updateStats() {
  const remaining = todos.filter((todo) => !todo.completed).length;
  statsText.textContent = `${remaining} task${
    remaining !== 1 ? "s" : ""
  } remaining`;
}

// Render todos
function renderTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
  const filteredTodos = getFilteredTodos();

  if (filteredTodos.length === 0) {
    todoList.innerHTML = '<div class="empty-state">No tasks to show</div>';
  } else {
    todoList.innerHTML = filteredTodos
      .map(
        (todo) => `
                    <li class="todo-item ${todo.completed ? "completed" : ""}">
                        <input type="checkbox" ${
                          todo.completed ? "checked" : ""
                        } 
                               onchange="toggleTodo(${todo.id})">
                        <span class="todo-text">${todo.text}</span>
                        <button class="delete-btn" onclick="deleteTodo(${
                          todo.id
                        })">Delete</button>
                    </li>
                `
      )
      .join("");
  }

  updateStats();
}

// Event listeners
addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

// Initial render
renderTodos();
