import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import ViewallUser from "../pages/ViewallUser";
import StudentComponent from "../StudentForm/StudentForm";
import AllStudentsTable from "../pages/AllStudentsTable";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await api.get("/user");
      setUser(response.data);
    } catch (err) {
      navigate("/login");
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/logout");
      localStorage.removeItem("token");
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px" }}>
      <h2>Dashboard</h2>
      <p>Welcome, {user.name}!</p>
      <p>Email: {user.email}</p>
      <button onClick={handleLogout} style={{ padding: "10px 20px" }}>
        Logout
      </button>
      <ViewallUser />
      <StudentComponent />
      <AllStudentsTable />
    </div>
  );
}

export default Dashboard;
