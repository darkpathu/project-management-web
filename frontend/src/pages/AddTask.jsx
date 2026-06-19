import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from '../services/api';

const AddTask = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Frontend Validation [cite: 35-37]
    if (!title.trim()) {
      setError('Task Title is required.');
      return;
    }
    if (description.trim().length < 20) {
      setError('Description must be at least 20 characters long.');
      return;
    }

    try {
      await createTask({ title, description, status });
      navigate('/'); // Redirect back to Dashboard on success
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task. Please try again.');
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100 mt-10">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Create New Task</h2>
      
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-sm font-medium border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title Field [cite: 32] */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Task Title <span className="text-red-500">*</span></label>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            placeholder="e.g., Fix Navigation Bug"
          />
        </div>

        {/* Description Field [cite: 33] */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Description <span className="text-red-500">*</span></label>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            placeholder="Detail the requirements here... (Minimum 20 characters)"
          />
          <div className={`text-xs text-right mt-1 font-medium ${description.length < 20 ? 'text-red-500' : 'text-green-600'}`}>
            {description.length} / 20 characters
          </div>
        </div>

        {/* Status Dropdown [cite: 34] */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Initial Status</label>
          <select 
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
          </select>
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition shadow-md"
        >
          Save Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;