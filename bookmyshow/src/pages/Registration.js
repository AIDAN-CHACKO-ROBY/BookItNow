import { useNavigate } from "react-router-dom";

export default function Registration() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: "450px", margin: "auto" }}>
        <h3>Create Account</h3>

        <input className="form-control mb-2" placeholder="Full Name" />
        <input className="form-control mb-2" placeholder="Email" />
        <input className="form-control mb-2" placeholder="Mobile Number" />
        <input className="form-control mb-2" type="password" placeholder="Password" />
        <input className="form-control mb-3" type="password" placeholder="Confirm Password" />

        <button className="btn w-100" onClick={() => navigate("/login")}>
          Register
        </button>
      </div>
    </div>
  );
}
