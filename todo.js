import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, "data", "todos.json");

// Load todos
function loadTodos() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

// Save todos
function saveTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// CLI command
const command = process.argv[2];
const input = process.argv.slice(3).join(" ");

switch (command) {
  case "add":
    if (!input) {
      console.log("❌ Please provide a todo");
      break;
    }
    addTodo(input);
    break;

  case "list":
    listTodos();
    break;

  case "done":
    markDone(Number(process.argv[3]));
    break;

  case "delete":
    deleteTodo(Number(process.argv[3]));
    break;

  default:
    showHelp();
}

// Functions
function addTodo(text) {
  const todos = loadTodos();
  todos.push({
    id: Date.now(),
    text,
    completed: false,
  });
  saveTodos(todos);
  console.log("✅ Todo added");
}

function listTodos() {
  const todos = loadTodos();
  if (todos.length === 0) {
    console.log("📭 No todos found");
    return;
  }

  todos.forEach((t, i) => {
    console.log(
      `${i + 1}. ${t.completed ? "✔" : "❌"} ${t.text}`
    );
  });
}

function markDone(index) {
  const todos = loadTodos();
  if (!todos[index - 1]) {
    console.log("❌ Invalid todo number");
    return;
  }
  todos[index - 1].completed = true;
  saveTodos(todos);
  console.log("✅ Todo marked as done");
}

function deleteTodo(index) {
  const todos = loadTodos();
  if (!todos[index - 1]) {
    console.log("❌ Invalid todo number");
    return;
  }
  todos.splice(index - 1, 1);
  saveTodos(todos);
  console.log("🗑 Todo deleted");
}

function showHelp() {
  console.log(`
📌 CLI Todo App Commands

node todo.js add "Buy milk"
node todo.js list
node todo.js done 1
node todo.js delete 1
`);
}