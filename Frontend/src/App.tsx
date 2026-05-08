
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<h1>Welcome to the Frontend</h1>} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Dashboard" 
            element={ <ProtectedRoute> 
                       <Dashboard />
                      </ProtectedRoute>
                    }
         />

      </Routes>
    </Router>
  )
}


export default App;
