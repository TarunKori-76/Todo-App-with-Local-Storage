const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const taskCount = document.getElementById("taskCount");
const clearCompletedBtn = document.getElementById("clearCompleted");
const filterBtns = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Save todos
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render todos
function renderTodos() {
  todoList.innerHTML = "";

  let filteredTodos = todos;

  if (currentFilter === "active") {
    filteredTodos = todos.filter((t) => !t.completed);
  } else if (currentFilter === "completed") {
    filteredTodos = todos.filter((t) => t.completed);
  }

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `
      <p style="color:white; opacity:0.7; text-align:center; padding:15px;">
        No tasks here 😶
      </p>
    `;
  }

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.classList.add("todo");

    if (todo.completed) li.classList.add("completed");

    li.innerHTML = `
      <div class="todo-left">
        <input type="checkbox" ${todo.completed ? "checked" : ""} />
        <span class="task-text">${todo.text}</span>
      </div>

      <div class="todo-actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Checkbox
    li.querySelector("input").addEventListener("change", () => {
      todo.completed = !todo.completed;
      saveTodos();
      renderTodos();
    });

    // Delete
    li.querySelector(".delete-btn").addEventListener("click", () => {
      todos = todos.filter((t) => t.id !== todo.id);
      saveTodos();
      renderTodos();
    });

    // Edit
    li.querySelector(".edit-btn").addEventListener("click", () => {
      const newText = prompt("Edit your task:", todo.text);

      if (newText !== null && newText.trim() !== "") {
        todo.text = newText.trim();
        saveTodos();
        renderTodos();
      }
    });

    todoList.appendChild(li);
  });

  updateTaskCount();
}

// Update count
function updateTaskCount() {
  const total = todos.length;
  const active = todos.filter((t) => !t.completed).length;

  taskCount.textContent = `${active} active out of ${total}`;
}

// Add todo
function addTodo() {
  const text = todoInput.value.trim();

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };

  todos.unshift(newTodo);
  saveTodos();
  renderTodos();

  todoInput.value = "";
}

// Add button
addBtn.addEventListener("click", addTodo);

// Enter key
todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo();
});

// Clear completed
clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  renderTodos();
});

// Filter buttons
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

// Start
renderTodos();
