import React from "react";
import { useLoaderData } from "react-router";
import ProductCard from "./Components/ProductCard";
import { Link, useLocation } from "react-router";
const Home = () => {
  const products = useLoaderData();
  const slicedData = products.slice(0, 8);
  const location = useLocation();
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-10">
        {slicedData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div>
        {location.pathname === "/" && (
          <div className="flex justify-center mt-5">
            <Link
              to={"/apps"}
              className="btn bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] text-white"
            >
              Show All
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
