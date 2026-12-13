import express from "express";
const app = express();
const PORT =process.env.PORT || 3000;
  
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
    const id =Number(req.params.id);
    const todo =todos.find((todo) =>todo.id === id);

    if(!todo){
        return res.status(404).json({
            error:"Todo not found"
        });
    }
    res.json(todo;
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});