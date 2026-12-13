import express from "express";
const app = express();
  const PORT = process.env.PORT || 3000;
  
app.use(express.json());

const todos =[{
    id:1,
    title:"Learn Express",
    done: false
}];
let nextId =2; 
app.get("/",(req,res) => {
    res.json({message: "Todo app is running"});
});
app.get("/todos", (req, res) => {
    res.json(todos);
});
app.get("/todos/:id",(req, res) => {
    const id = Number(req.params.id);
    const todo =todos.find((todo) =>todo.id === id);

    if(!todo){
        return res.status(404).json({
            error:"Todo not found"
        });
    }
    res.json(todo);
});


app.post("/todos", (req, res) => {
  const { title } = req.body;

  // Check whether title exists and is a string
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      error: "title is required"
    });
  }

  // Check minimum title length
  if (title.trim().length < 3) {
    return res.status(400).json({
      error: "title must be at least 3 characters"
    });
  }

  // Create a new todo
  const newTodo = {
    id: nextId,
    title: title.trim(),
    done: false
  };

  // Add it to our array
  todos.push(newTodo);

  // Prepare the next ID
  nextId++;

  // Send the created todo
  res.status(201).json(newTodo);
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
