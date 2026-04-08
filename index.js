const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config({ path: "./.env" });
const path = require("path");

// db
mongoose.connect(process.env.MONGO_URL);
const app = express();

// middleware
app.use(express.json());
app.use(express.static("uploads"));
app.use(express.static(path.join(__dirname, "dist")));
// app.use(cors({ origin: "https://host-portfolio.onrender.com" }))
// app.use(cors({ origin: "http://localhost:5173" }));
app.use(cors({ origin: true }));

// route
app.use("/api/v1/project", require("./routes/projectRoute"));

app.use("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
  // res.status(404).json({ message: "Resource not found" })
});

// server
mongoose.connection.once("open", () => {
  console.log("Mongo connected");
  app.listen(
    process.env.PORT,
    console.log(`Server running ${process.env.PORT}`),
  );
});
