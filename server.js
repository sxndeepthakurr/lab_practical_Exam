const express = require("express");
const mongoose = require("mongoose");
const courseRoutes = require("./routes/routes");

const app = express();


app.use(express.json());


app.use("/api", courseRoutes);


mongoose.connect("mongodb://127.0.0.1:27017/courseDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});