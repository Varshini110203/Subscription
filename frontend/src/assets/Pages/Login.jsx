import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import InputField from "../Components/InputField";
import Button from "../Components/Button";
import { useState } from "react";
import "../Styles/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const handleClick = () => {
   const users = JSON.parse(localStorage.getItem("user")) || [];

    if (!form.email || !form.password) {
      toast.error("⚠️ Please fill all the fields");
      return;
    }

    const storedUser = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!storedUser) {
      toast.error("❌ Invalid email or password");
      return;
    }
    if (storedUser.role === "admin") {
      toast.success("✅ Admin login successful");
      localStorage.setItem("currentUser", JSON.stringify(storedUser));
      navigate("/Admindashboard");
    } else {
      toast.success("✅ User login successful");
      localStorage.setItem("currentUser", JSON.stringify(storedUser));
      navigate("/Userdashboard");
    }
  };

  return (
    <div className="container">
      <div className="login-form">
        <h2 className="login-title">Login</h2>
        <InputField
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <InputField
          type="password"
          name="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <Button onClick={handleClick} text="Submit" className="login-button" />

        <div className="register-link">
          <Link to="/Register">Don't have an account? Register</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
