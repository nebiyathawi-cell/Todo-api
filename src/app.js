import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;

// 1. JSON middleware
app.use(express.json());

// 2. Logger middleware
app.use((req, res, next) => {
  const startTime = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - startTime;

    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`,
    );
  });

  next();
});

const todos = [
  {
    id: 1,
    title: "Learn Express",
    done: false,
  },
];
let nextId = 2;
app.get("/", (req, res) => {
  res.json({ message: "Todo API  is running" });
});
app.get("/todos", (req, res) => {
  const { done } = req.query;

  // If no filter is provided, return all todos
  if (done === undefined) {
    return res.json(todos);
  }

  // Validate query parameter
  if (done !== "true" && done !== "false") {
    return res.status(400).json({
      error: "done must be true or false",
    });
  }

  // Convert string to boolean
  const isDone = done === "true";

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    return todo.done === isDone;
  });

  res.json(filteredTodos);
});
app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }
  res.json(todo);
});

app.post("/todos", (req, res) => {
  const { title } = req.body;

  // Check whether title exists and is a string
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      error: "title is required",
    });
  }

  // Check minimum title length
  if (title.trim().length < 3) {
    return res.status(400).json({
      error: "title must be at least 3 characters",
    });
  }

  // Create a new todo
  const newTodo = {
    id: nextId,
    title: title.trim(),
    done: false,
  };

  // Add it to our array
  todos.push(newTodo);

  // Prepare the next ID
  nextId++;

  // Send the created todo
  res.status(201).json(newTodo);
});
app.patch("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  // Find the todo
  const todo = todos.find((todo) => todo.id === id);

  // Check whether the todo exists
  if (!todo) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  const { title, done } = req.body;

  // Validate title if provided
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

  // Validate done if provided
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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
