import React from "react";
import useProducts from "../hooks/useProducts";

const Apps = () => {
  const {Products}= useProducts('products')
  return <div>Products:{Products.length}</div>
};

export default Apps;
