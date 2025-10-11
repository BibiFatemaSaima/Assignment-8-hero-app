import React from "react";
// import { useLoaderData } from "react-router";
import ProductCard from "./Components/ProductCard";
import { Link } from "react-router";

import useProducts from "../hooks/useProducts";

const Home = () => {
  // const products = useLoaderData();
  // const slicedData = products.slice(0, 8);
  // const location = useLocation();
  const { products, loading, error } = useProducts();
  if (loading) return <p>Loading</p>
  if (error)return <p>error loading products.</p>
  const slicedData = products.slice(0, 8);

  return (
    <div>
      <div className="flex justify-between py-2 items-center">
        <h1 className="text-3xl font-semibold">12 App found</h1>
        <Link className="btn btn-outline" to="/products">
          See All data
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-10">
        {slicedData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {/* <div>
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
      </div> */}
    </div>
  );
};

export default Home;
