const addTodosToList = (todos) => {
  const todolist = document.getElementById("todo-list");
  for (const todo of todos) {
    const li = document.createElement("li");
    li.textContent = `TODO: ${todo.message}`;
    todolist.appendChild(li);
  }
};

const postTodo = async (event) => {
  event.preventDefault();
  const form = event.target;
  const todo = Object.fromEntries(new FormData(form));
  try {
    const response = await fetch("/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo)
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    addTodosToList([await response.json()]);
    form.reset();
  } catch (error) {
    console.log(`Fehler: ${error.message}`);
  }
};

const main = async () => {
  document.getElementById("todo-form").addEventListener("submit", postTodo);
  try {
    const response = await fetch("/todos");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    addTodosToList(await response.json());
  } catch (error) {
    console.log(`Fehler: ${error.message}`);
  }
};

document.addEventListener("DOMContentLoaded", main);
