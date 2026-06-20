const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const todoRoutes = require("./routes/todoRoutes");
const syllabusRoutes = require("./routes/syllabusRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const gradeRoutes = require("./routes/gradeRoutes");

const app = express();

// Database Connection
connectDB();

// Middleware
app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true
  })
);

// Static Upload Folder
app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    project: "Acadify",
    message:
      "Acadify API Running Successfully 🚀"
  });
});

// API Routes
app.use("/api/auth", authRoutes);

app.use(
  "/api/assignments",
  assignmentRoutes
);

app.use(
  "/api/todos",
  todoRoutes
);

app.use(
  "/api/syllabus",
  syllabusRoutes
);

app.use(
  "/api/submissions",
  submissionRoutes
);

app.use(
  "/api/grades",
  gradeRoutes
);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

// Global Error Handler
app.use(
  (err, req, res, next) => {
    console.error(err);

    res.status(
      err.status || 500
    ).json({
      success: false,
      message:
        err.message ||
        "Internal Server Error"
    });
  }
);

// Server Start
const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🚀 Acadify Server Running On Port ${PORT}`
  );
});