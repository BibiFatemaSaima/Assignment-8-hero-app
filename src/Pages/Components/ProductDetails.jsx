import React from "react";
import { useParams } from "react-router";
import useProducts from "../../hooks/useProducts";

const ProductDetails = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const product = products.find((p) => p.id == id);
  console.log(product);

  return (
    <div>
      <h1>saima</h1>
    </div>
  );
};

export default ProductDetails;
