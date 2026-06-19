const express = require('express');
const cors = require('cors');
require('./config/db');

// Initialize the app
const app = express();

// Middleware
app.use(cors()); // Allows your React frontend to talk to this backend
app.use(express.json()); // Allows the server to read JSON data

const taskRoutes = require('./routes/taskRoutes');
app.use('/tasks', taskRoutes);

// A simple test route
app.get('/', (req, res) => {
    res.send('Backend Server is running!');
});

// Define the port
const PORT = 5000;

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});