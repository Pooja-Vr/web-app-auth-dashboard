
const Dashboard = () => {

   function logout() {
    localStorage.removeItem("token");
    window.location.href = "/";
  }

  return (
    <div className="p-6">
      <h2>Dashboard</h2>
      <p>Welcome! You are logged in.</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Dashboard;
