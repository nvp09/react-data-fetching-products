function ProductCard({ product, onDelete }) {
    return (
      <div className="product-card">
        <button
          className="delete-btn"
          onClick={() => onDelete(product.id)}
        >
          ×
        </button>
  
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
  
        <div className="product-info">
          <p><strong>Product name:</strong> {product.name}</p>
          <p><strong>Product price:</strong> {product.price} Baht</p>
          <p className="description">{product.description}</p>
        </div>
      </div>
    );
  }
  
  export default ProductCard;