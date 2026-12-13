import express from "express";
const app = express();
const Port =process.env.Port || 3000;

app.get("/",(req,res) => {
    res.json({message: "Todo app is running"});
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});