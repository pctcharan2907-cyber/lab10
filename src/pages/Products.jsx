import React from 'react';
import { Link } from 'react-router-dom';

function Products({ products }) {
  return (
    <div className="page">
      <h1>Products</h1>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>${product.price}</p>
            <Link to={`/products/${product.id}`}>View details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
