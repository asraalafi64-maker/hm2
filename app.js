// Authors: Jawad Ballan and Israa Lafi

// Import Express and initialize the application and port
const express = require("express");
const app = express();
const port = 3000;

// Global logger middleware: logs timestamp, HTTP method, and requested URL for every request
const logger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // Pass control to the next middleware or route handler
};

// Authorization middleware: checks if query parameter ?user=admin is provided
const authMiddleware = (req, res, next) => {
  const { user } = req.query;
  if (user !== "admin") return res.status(403).send("Access Denied"); // Block non-admin users with 403 Forbidden
  next(); // Allow access if user is "admin"
};

// Register the logger middleware globally for all incoming routes
app.use(logger);

// Home route (GET /): returns a welcome message in Hebrew
app.get("/", (req, res) => {
  res.send("ברוכים הבאים לדף הבית");
});

// Protected admin route (GET /admin): runs authMiddleware before serving the admin page
app.get("/admin", authMiddleware, (req, res) => {
  res.send("ברוכים הבאים לעמוד הניהול");
});

// Public route (GET /public): accessible without authentication
app.get("/public", (req, res) => {
  res.send("זה דף ציבורי");
});

// Start the server and listen on the specified port
app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});