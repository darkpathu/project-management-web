import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        {/* Navigation Bar */}
        <nav className="bg-blue-600 text-white p-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">Project Management Portal</h1>
            <div className="space-x-4">
              <Link to="/" className="hover:text-blue-200">Dashboard</Link>
              <Link to="/add" className="bg-white text-blue-600 px-4 py-2 rounded-md font-semibold hover:bg-blue-50">
                + Add Task
              </Link>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="container mx-auto p-4 mt-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddTask />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;