const express = require("express");

const app = express();
const port = process.argv[2] ?? 3000;

const todos = [
  { message: "Prepare for the exam", dueDate: "Friday" },
  { message: "Finish the lab assignment", dueDate: "Tuesday" }
];

app.get("/todos", (req, res) => {
  res.json(todos);
});


app.use(express.json());

app.get("/todos/:id", (req, res) => {
  const todo = todos[req.params.id];
  if (todo === undefined) {
    return res.sendStatus(404);
  }
  res.json(todo);
});

app.post("/todos", (req, res) => {
  const todo = req.body;
  todos.push(todo);
  const id = todos.length - 1;
  res.status(201).location(`/todos/${id}`).json(todo);
});
app.use(express.static(__dirname + "/public"));
app.listen(port);
