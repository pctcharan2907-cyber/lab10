import React from 'react';
import { useParams, Link, Outlet } from 'react-router-dom';

function ProductDetail({ products }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="page">
        <h1>Product not found</h1>
        <p>
          <Link to="/products">Back to products</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <Link to="reviews">See reviews</Link>
      <Outlet />
    </div>
  );
}

export default ProductDetail;
