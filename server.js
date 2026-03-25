const express = require("express");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");


const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// DB connect
connectDB();

// Routes
app.use("/", bookRoutes);

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});