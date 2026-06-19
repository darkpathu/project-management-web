import { useState, useEffect } from 'react';
import { getTasks, updateTaskStatus, deleteTask } from '../services/api';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false); // Clears the loading indicator [cite: 42]
    }
  };

  const handleComplete = async (id) => {
    await updateTaskStatus(id, 'Completed');
    fetchTasks(); // Refresh list after updating
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks(); // Refresh list after deleting
  };

  const filteredTasks = tasks.filter(task => 
    filter === 'All' ? true : task.status === filter
  );

  // Loading State [cite: 42]
  if (loading) {
    return <div className="text-center mt-20 text-xl font-semibold text-blue-600 animate-pulse">Fetching your tasks...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Tasks</h2>
        {/* Status Filter [cite: 18] */}
        <select 
          className="border border-gray-300 p-2 rounded-md shadow-sm"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Empty State [cite: 43] */}
      {filteredTasks.length === 0 ? (
        <div className="text-center bg-gray-100 py-12 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-xl text-gray-500 mb-2">No tasks found in this category.</p>
          <p className="text-gray-400">Click "+ Add Task" in the top right to create one!</p>
        </div>
      ) : (
        /* Task Cards [cite: 22-27] */
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((task) => (
            <div key={task.id} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-2 text-gray-800">{task.title}</h3>
              <p className="text-gray-600 mb-4 h-16 overflow-hidden">{task.description}</p>
              
              <div className="flex justify-between items-center mb-6">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  task.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                  task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {task.status}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  {new Date(task.created_at).toLocaleDateString()}
                </span>
              </div>

              {/* Action Buttons [cite: 28-29] */}
              <div className="flex gap-3">
                {task.status !== 'Completed' && (
                  <button 
                    onClick={() => handleComplete(task.id)}
                    className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition"
                  >
                    Complete
                  </button>
                )}
                <button 
                  onClick={() => handleDelete(task.id)}
                  className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg text-sm font-semibold hover:bg-red-100 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;