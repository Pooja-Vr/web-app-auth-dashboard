import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {login } from '../services/api';
const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const  [error, setError] = useState('');


// login submit handler

const handleLogin = async (e: React.FormEvent) =>{
    e.preventDefault();

    try{
      const res = await login({email, password});

      // Assuming the response contains a token on successful login
      if(res.token){
        // Store the token in localStorage or context
        localStorage.setItem('token', res.token);
        // Navigate to the dashboard or home page
        navigate('/dashboard');
      }else{
        setError('Invalid email or password');
      }
    }catch(err){
      setError('An error occurred during login. Please try again.');
    }
}














  return (
    <div> 
      <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p>{error}</p>}

      <button type="submit">Login</button>
    </form>
    </div>
  )
}

export default Login ;