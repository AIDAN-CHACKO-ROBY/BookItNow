import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUserRole }) {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === "admin@bms") {
      setUserRole("admin");
      alert("Admin login successful");
      navigate("/admin");
    } else {
      setUserRole("user");
      alert("Login successful");
      navigate("/home");
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: "400px", margin: "auto" }}>
        <h3>Login</h3>

        <input
          className="form-control mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
        />

        <button className="btn w-100" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}
