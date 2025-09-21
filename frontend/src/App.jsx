import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Register from "../src/assets/Pages/Register";
import Login from "../src/assets/Pages/Login";
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import Admindashboard from "./assets/Pages/Admindashboard";
import ProtectedRoute from "./assets/Components/ProtectedRoute";
import ProtectRoute from "./assets/Components/ProtectRoute";
import Userdashboard from "./assets/Pages/Userdashboard";
import MyProducts from "./assets/Pages/MyProducts";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route
            path="/Admindashboard"
            element={
              <ProtectedRoute>
                <Admindashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Userdashboard"
            element={
              <ProtectRoute>
                <Userdashboard />
              </ProtectRoute>
            }
          />
          <Route
            path="/myproducts"
            element={
              <ProtectRoute>
                <MyProducts />
              </ProtectRoute>
            }
          />
        </Routes>
      </BrowserRouter>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;
