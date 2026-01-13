import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import ProductCard from "./components/ProductCard";

function App() {
  const [productData, setProductData] = useState([]);

  const getProductData = async () => {
    const response = await axios.get(
      "http://localhost:4001/products"
    );
    setProductData(response.data.data);
  };

  useEffect(() => {
    getProductData();
  }, []);


  const handleDelete = async (id) => {
    await axios.delete(
      `http://localhost:4001/products/${id}`
    );

    setProductData((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="app">
      <h1 className="app-title">Product</h1>

      <div className="product-list">
        {productData.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;