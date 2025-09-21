import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Button from "../Components/Button";
import "../Styles/Userdashboard.css";
import { useNavigate, Link } from "react-router-dom";

const UserDashboard = () => {
  const [products, setProducts] = useState([]);
  const [myProducts, setMyProducts] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const navigate = useNavigate();

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(storedProducts);

    const storedSubs =
      JSON.parse(localStorage.getItem(`subscriptions_${currentUser.email}`)) ||
      [];
    setMyProducts(storedSubs);
  }, []);

  const handleSubscribe = (product) => {
    if (myProducts.find((p) => p.productId === product.productId)) {
      toast.warning("Already subscribed!");
      return;
    }

    const updatedSubs = [...myProducts, product];
    setMyProducts(updatedSubs);
    localStorage.setItem(
      `subscriptions_${currentUser.email}`,
      JSON.stringify(updatedSubs)
    );
    toast.success("Subscribed successfully");
  };

  const handleCancel = (productId) => {
    const updatedSubs = myProducts.filter((p) => p.productId !== productId);
    setMyProducts(updatedSubs);
    localStorage.setItem(
      `subscriptions_${currentUser.email}`,
      JSON.stringify(updatedSubs)
    );
    toast.success("Subscription cancelled");
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <div className="navbar">
        <h2 className="dashboard-title">Welcome {currentUser.userName}!</h2>
        <div className="nav-links">
          <Link to="/myproducts" className="my-products-link">
            📦My Products
          </Link>
          <Button text="Logout" onClick={logout} className="logout-button" />
        </div>
      </div>

      <div className="products-list">
        <h3>All Products</h3>
        {products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          <table className="products-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Price (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.productId}>
                  <td>{p.productName}</td>
                  <td>{p.description}</td>
                  <td>{p.price}</td>
                  <td>
                    {myProducts.find((sub) => sub.productId === p.productId) ? (
                      <Button
                        text="Cancel Subscribe"
                        onClick={() => handleCancel(p.productId)}
                        className="action-button cancel-button"
                      />
                    ) : (
                      <Button
                        text="Subscribe"
                        onClick={() => handleSubscribe(p)}
                        className="action-button subscribe-button"
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
