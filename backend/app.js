const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const artifactRoutes = require("./routes/artifactRoutes");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:4200",
  credentials: true
}));

mongoose.connect("mongodb://127.0.0.1:27017/researchhub")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/artifacts", artifactRoutes);

app.listen(5000, () => console.log("Server running on 5000"));