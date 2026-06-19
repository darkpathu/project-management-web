const db = require('../config/db');

// GET /tasks - Returns all tasks
exports.getTasks = async (req, res) => {
    try {
        const [tasks] = await db.query('SELECT * FROM Task ORDER BY created_at DESC');
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// POST /tasks - Create a task
exports.createTask = async (req, res) => {
    const { title, description, status } = req.body;

    // Assessment Validation Requirements
    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }
    if (description && description.length < 20) {
        return res.status(400).json({ message: 'Description must be at least 20 characters' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO Task (title, description, status) VALUES (?, ?, ?)',
            [title, description, status || 'Pending']
        );
        res.status(201).json({ id: result.insertId, title, description, status });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// PUT /tasks/:id - Update task status
exports.updateTask = async (req, res) => {
    const { status } = req.body;
    const { id } = req.params;

    try {
        await db.query('UPDATE Task SET status = ? WHERE id = ?', [status, id]);
        res.status(200).json({ message: 'Task status updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE /tasks/:id - Delete task
exports.deleteTask = async (req, res) => {
    const { id } = req.params;

    try {
        await db.query('DELETE FROM Task WHERE id = ?', [id]);
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};