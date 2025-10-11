import React from "react";
import useProducts from "../hooks/useProducts";

const Apps = () => {
  const {Products}= useProducts
  return <div>Products:{Products.length}</div>
};

export default Apps;
