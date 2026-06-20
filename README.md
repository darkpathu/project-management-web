# Project Management Portal

A full-stack web application designed to manage project tasks. It features a React-based frontend styled with Tailwind CSS, and a Node.js/Express backend connected to a MySQL database. Users can view, create, update the status of, and delete tasks.

## 🚀 Setup Steps

### Prerequisites
* Node.js and npm installed
* MySQL Server running locally

### 1. Database Configuration
Open MySQL Workbench and run the following queries to set up the database:
```sql
CREATE DATABASE project_management;
USE project_management;

CREATE TABLE Task (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('Pending', 'In Progress', 'Completed') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

2. Installation & Running
Clone the repository:

Bash
git clone [https://github.com/YOUR-USERNAME/project-management-web.git](https://github.com/darkpathu/project-management-assessment.git)
cd project-management-assessment
Start the Backend Server:

Bash
cd backend
npm install
node server.js
# The server will run on http://localhost:5000
Start the Frontend Server:
Open a new terminal window:

Bash
cd frontend
npm install
npm run dev 
# The application will be available at http://localhost:5173

🧠 Assumptions Made
Local Environment: It is assumed the user is running MySQL locally on the default port 3306 with the username root.

Port Availability: Ports 5000 (backend) and 5173 (frontend) are assumed to be open and available on the host machine.

CORS: The backend is configured to accept requests from any origin during development to facilitate testing between Vite and the Express server.

Modern CSS Setup: Tailwind CSS Version 4 (@tailwindcss/vite) was utilized for styling, which negates the need for legacy configuration files like tailwind.config.js.

📡 API Documentation
Base URL: http://localhost:5000

1. Get All Tasks
Endpoint: GET /tasks

Description: Retrieves a list of all tasks ordered by creation date.

Response: Array of task objects.

2. Create a New Task
Endpoint: POST /tasks

Description: Creates a new task.

Validation: title is required. description must be at least 20 characters long.

 Update Task Status
Endpoint: PUT /tasks/:id

Description: Updates the status of an existing task (e.g., to 'Completed').

Endpoint: DELETE /tasks/:id

Description: Permanently removes a task from the database.