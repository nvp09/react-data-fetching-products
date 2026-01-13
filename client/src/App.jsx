import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [status, setStatus] = useState("loading");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const result = await axios.get("http://localhost:4001/products");
      setProducts(result.data.data);
      setStatus("complete");
    } catch {
      setStatus("failed");
    }
  };

  const handleDeleteProduct = async (id) => {
    await axios.delete(`http://localhost:4001/products/${id}`);
    await getProducts();
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>

      <div className="product-list">
        {status === "loading" ? (
          <span>Loading...</span>
        ) : status === "complete" ? (
          products.map((product) => (
            <div key={product.id} className="product">
              <div className="product-preview">
                <img
                  src={product.image}
                  alt="some product"
                  width="350"
                  height="350"
                />
              </div>
              <div className="product-detail">
                <h1>Product name: {product.name}</h1>
                <h2>Product price: {product.price} Baht</h2>
                <p>Product description: {product.description}</p>
              </div>
              <button
                onClick={() => handleDeleteProduct(product.id)}
                className="delete-button"
              >
                x
              </button>
            </div>
          ))
        ) : (
          <span>Fetching Error...</span>
        )}
      </div>
    </div>
  );
}

export default App;
