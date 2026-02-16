const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

mongoose.connect("mongodb://127.0.0.1:27017/booksDB");

const app = express();
app.use(express.json());
app.use("/api", bookRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
