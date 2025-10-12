import React, { useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductCard from "./Components/ProductCard";

const Products = () => {
  const { products } = useProducts();
  const [search, setSearch] = useState('');
  const term = search.trim() .toLocaleLowerCase();
  const searchedProducts = term
    ? products.filter(product =>
        product.name.toLocaleLowerCase().includes(term)
      )
    : products;
  console.log(searchedProducts);

  return (
    <div>
      <div className="flex justify-between py-2 items-center">
        <h1 className="text-3xl font-semibold">
          All App{" "}
          <span className="text-sm text-gray-500">
            ({products.length})found
          </span>
        </h1>
        <label className="input ">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="search products"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-10">
        {searchedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
