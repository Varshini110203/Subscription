import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Button from "../Components/Button";
import "../Styles/MyProducts.css";

const MyProducts = () => {
  const [myProducts, setMyProducts] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  useEffect(() => {
    const storedSubs = JSON.parse(localStorage.getItem(`subscriptions_${currentUser.email}`)) || [];
    setMyProducts(storedSubs);
  }, []);

  const handleCancel = (productId) => {
    const updatedSubs = myProducts.filter((p) => p.productId !== productId);
    setMyProducts(updatedSubs);
    localStorage.setItem(`subscriptions_${currentUser.email}`, JSON.stringify(updatedSubs));
    toast.success("Subscription cancelled");
  };

  return (
    <div className="my-products-container">
      <h2>My Products</h2>
      {myProducts.length === 0 ? (
        <p>No subscribed products yet.</p>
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
            {myProducts.map((p) => (
              <tr key={p.productId}>
                <td>{p.productName}</td>
                <td>{p.description}</td>
                <td>{p.price}</td>
                <td>
                  <Button
                    text="Cancel Subscribe"
                    onClick={() => handleCancel(p.productId)}
                    className="cancel-button"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyProducts;
