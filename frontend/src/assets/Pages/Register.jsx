import InputField from "../Components/InputField";
import Button from "../Components/Button";
import { useState } from "react";
import "../Styles/Register.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    userName: "",
    email: "",
    password: "",
    role: "user", 
  });

  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (!form.userName || !form.email || !form.password || !form.role) {
      toast.error("⚠️ Please fill all the fields");
      return;
    }
    const users = JSON.parse(localStorage.getItem("user")) || [];
    const newUserId = users.length > 0 ? users[users.length - 1].userId + 1 : 1;
    const newUser = { userId: newUserId, ...form };
    users.push(newUser);
    localStorage.setItem("user", JSON.stringify(users));

    toast.success("✅ Registration successful");
    setForm({ userName: "", email: "", password: "", role: "user" });
    navigate("/Login");
  };

  return (
    <div className="container">
      <div className="register-form">
        <h2 className="register-title">Register</h2>
        <form>
          <InputField
            name="userName"
            label="UserName"
            value={form.userName}
            placeholder="Enter your username"
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
          />
          <InputField
            name="email"
            label="Email"
            type="email"
            value={form.email}
            placeholder="Enter your email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <InputField
            name="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <div className="input-field">
            <select
              id="role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <Button
            text="Register"
            type="submit"
            className="register-button"
            onClick={submit}
          />
          <Link to="/Login">Already have an account?</Link>
        </form>
      </div>

    </div>
  );
};

export default Register;
