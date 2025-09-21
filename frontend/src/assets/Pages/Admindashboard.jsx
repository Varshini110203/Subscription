import { useState, useEffect } from "react";
import Button from "../Components/Button";
import "../Styles/Admindashboard.css";
import InputField from "../Components/InputField";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [product, setProduct] = useState({
    productId: "",
    productName: "",
    description: "",
    price: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(stored);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleAddProduct = () => {
    if (!product.productId || !product.productName || !product.description || !product.price) {
     toast.warning("Please fill all the fields");
      return;
    }

    let updatedProducts;
    if (editIndex !== null) {
      updatedProducts = [...products];
      updatedProducts[editIndex] = product;
      setEditIndex(null);
    } else {
      updatedProducts = [...products, product];
    }

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    setProduct({ productId: "", productName: "", description: "", price: "" });
    setShowModal(false);
    toast.success(editIndex !== null ? "Product updated successfully" : "Product added successfully");
  };

  const handleDelete = (index) => {
    const updatedProducts = products.filter((_, i) => i !== index);
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    toast.success("Product deleted successfully"  );
  };

  const handleEdit = (index) => {
    setProduct(products[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  const logout = () => {
    toast.success("Logged out successfully");
    navigate("/login");
  }

  return (
    <div className="dashboard-container">
    <div className="navbar">
      <h2 className="dashboard-title">Welcome Admin!</h2>
      <Button text="Logout" onClick={logout} className="logout-button" />
      </div>
      <div className="admin-actions">
        <Button
          text="Add New Product ➕"
          className="add-product-button"
          onClick={() => {
            setProduct({ productId: "", productName: "", description: "", price: "" });
            setEditIndex(null);
            setShowModal(true);
          }}
        />
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{editIndex !== null ? "Edit Product" : "Add New Product"}</h3>

             <InputField
              type="text"
              name="productId"
              placeholder="Product ID"
              value={product.productId}
              onChange={handleChange}
            />

            <InputField 
             type="text"
              name="productName"
              placeholder="Product Name"
              value={product.productName}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Product Description"
              value={product.description}
              onChange={handleChange}
            ></textarea>
            <InputField
              type="number"
              name="price"
              placeholder="Product Price"
              value={product.price}
              onChange={handleChange}
            />

            <div className="modal-actions">
              <Button text={editIndex !== null ? "Update" : "Add"} onClick={handleAddProduct} className="update-button" /> 
              <Button text="Cancel" onClick={() => setShowModal(false)} />
            </div>
          </div>
        </div>
      )}
      <div className="products-list">
        <h3>Products</h3>
        {products.length === 0 ? (
          <p>No products added yet.</p>
        ) : (
          <table className="products-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>Price (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, index) => (
                <tr key={index}>
                  <td>{index+1}</td>
                  <td>{p.productName}</td>
                  <td>{p.description}</td>
                  <td>{p.price}</td>
                  <td>
                    <Button text="Edit" onClick={() => handleEdit(index)} className="edit-button" />
                    <span className="divider"> | </span>
                    <Button text="Delete" onClick={() => handleDelete(index)} className="delete-button" />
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

export default AdminDashboard;
