import express from "express";
import requireKey from "../middleware/requireKey.js";
const router = express.Router();

const todos = [
  {
    id: 1,
    title: "Learn javascript",
    done: false,
  },
];

let nextId = 2;
router.get("/", (req, res) => {
  const { done } = req.query;

  if (done === undefined) {
    return res.json(todos);
  }

  if (done !== "true" && done !== "false") {
    return res.status(400).json({
      error: "done must be true or false",
    });
  }

  const isDone = done === "true";

  const filteredTodos = todos.filter((todo) => {
    return todo.done === isDone;
  });

  res.json(filteredTodos);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  res.json(todo);
});
router.post("/", (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      error: "title is required",
    });
  }

  if (title.trim().length < 3) {
    return res.status(400).json({
      error: "title must be at least 3 characters",
    });
  }

  const newTodo = {
    id: nextId,
    title: title.trim(),
    done: false,
  };

  todos.push(newTodo);
  nextId++;

  res.status(201).json(newTodo);
});
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  const { title, done } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        error: "title is required",
      });
    }

    if (title.trim().length < 3) {
      return res.status(400).json({
        error: "title must be at least 3 characters",
      });
    }

    todo.title = title.trim();
  }

  if (done !== undefined) {
    if (typeof done !== "boolean") {
      return res.status(400).json({
        error: "done must be true or false",
      });
    }

    todo.done = done;
  }

  res.json(todo);
});
router.delete("/:id", requireKey, (req, res) => {
  const id = Number(req.params.id);

  const todoIndex = todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  todos.splice(todoIndex, 1);

  res.status(204).send();
});

export default router;
