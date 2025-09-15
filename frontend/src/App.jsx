import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Login from './components/Login';
import AddTask from './components/AddTask';
import EditTask from './components/EditTask';
import Tasks from './components/Tasks';
import DeleteTask from './components/DeleteTask';
import Logout from './components/Logout';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function App() {
  const navigate = useNavigate();

  useEffect(() => {
    async function refreshToken() {
      try {
        const response = await fetch('http://localhost:8000/api/token/refresh/', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            refresh: sessionStorage.getItem('refresh_token'),
          }),
        });

        if (response.ok) {
          const data = await response.json();
          sessionStorage.setItem('access_token', data.access);
        } else {
          throw new Error('Refresh failed');
        }
      } catch (error) {
        console.error('Error:', error);
        alert(`Session expired. Please login again.`);
        sessionStorage.removeItem('access_token');
        sessionStorage.removeItem('refresh_token');
        navigate('/login');
      }

    }

    // Refresh every 4 minutes (before token expires)
    const interval = setInterval(refreshToken, 4 * 60 * 1000);

    return () => clearInterval(interval); // cleanup
  }, [navigate]);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/logout' element={<Logout />} />
        <Route path='/add-task' element={<AddTask />} />
        <Route path='/edit-task/:id' element={<EditTask />} />
        <Route path='/delete-task/:id' element={<DeleteTask />} />
        <Route path='/' element={<Tasks />} />
      </Routes>
    </>
  );
}

export default App;
