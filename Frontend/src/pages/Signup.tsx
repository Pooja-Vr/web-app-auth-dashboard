import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../services/api";
const Signup = () => {

   const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");



  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await signup({
        name,
        email,
        password,
      });

      if (res.success) {
        setSuccess("Account created successfully");
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setError(res.message || "Signup failed");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
  };

  return (
<form onSubmit={handleSignup}>
      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {error && <p>{error}</p>}
      {success && <p>{success}</p>}

      <button type="submit">Create Account</button>
    </form>  )
}

export default Signup;
