import express from "express";
import logger from "./middleware/logger.js";
import todoRoutes from "./routes/todos.js";

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(logger);


app.get("/", (req, res) => {
  res.json({
    message: "Todo API is running",
  });
});


app.use("/todos", todoRoutes);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});