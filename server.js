// Import Express framework (used to create server & APIs)
const express = require("express");

// Import CORS middleware (allows frontend to call this API)
const cors = require("cors");

// Import File System module (used to read/write JSON file)
const fs = require("fs");

// Create Express app
const app = express();

// Enable CORS for all routes
app.use(cors());

// Middleware to parse JSON request body (important for POST requests)
app.use(express.json());

// Function to read JSON file (fresh data every time)
const getQuestions = () => {
  // Read file synchronously (blocking operation)
  const data = fs.readFileSync("./questions.json", "utf-8");

  // Convert JSON string into JavaScript object/array
  return JSON.parse(data);
};

// Route 1: Get all questions
app.get("/api/questions", (req, res) => {

  // Get latest questions from file
  const questions = getQuestions();

  // optional filter (query param like ?category=frontend)
  const category = req.query.category;

  // If category is provided, filter questions
  if (category) {
    const filtered = questions.filter(q => q.category === category);

    // Return only filtered questions
    return res.json(filtered);
  }

  // If no filter, return all questions
  res.json(questions);
});

// Route 2: Get random question
app.get("/api/random", (req, res) => {

  // Get latest questions
  const questions = getQuestions();

  // Pick a random index
  const random = questions[Math.floor(Math.random() * questions.length)];

  // Send random question
  res.json(random);
});

// Route 3: Add new question (POST)
app.post("/api/questions", (req, res) => {

  // Get current questions
  const questions = getQuestions();

  // Create new question object
  const newQuestion = {
    id: questions.length + 1, // simple ID generation (not ideal for production)
    ...req.body              // spread user data from request body
  };

  // Add new question to array
  questions.push(newQuestion);

  // Save updated array back to JSON file
  fs.writeFileSync("./questions.json", JSON.stringify(questions, null, 2));

  // Send response back to client
  res.json({ message: "Question added", data: newQuestion });
});

// Start server on port 9493
app.listen(9493, () => {
  console.log("Server running on port 9493");
});