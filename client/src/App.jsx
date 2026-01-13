import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
    const result = await axios.get("http://localhost:4001/products");
    setProduct(result.data.data);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4001/products/${id}`);
      setProduct((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Delete failed:", error.response?.data || error.message);
    }
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>

      <div className="product-list">
        {product.map((item) => (
          <div className="product" key={item.id}>
            <div className="product-preview">
              <img src={item.image} alt={item.name} width="350" height="350" />
            </div>

            <div className="product-detail">
              <h1>Product name: {item.name}</h1>
              <h2>Product price: {item.price} Baht</h2>
              <p>Product description: {item.description}</p>
            </div>

            <button
              className="delete-button"
              onClick={() => handleDelete(item.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
