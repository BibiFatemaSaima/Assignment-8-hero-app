import React from "react";
import CardImg from "../../assets/fi_9131795.png";
import CardImg2 from "../../assets/fi_1828884.png";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  // console.log(product);

  const { image, title, ratingAvg, downloads,id } = product;

  return (
    <Link>
      <div className="card bg-base-100 border shadow-sm p-2 hover:scale-105 transition ease-in-out">
        <figure>
          <img
            src={image}
            alt="Shoes"
            className="w-[250px] h-[200px] object-cover"
          />
        </figure>
        <h2 className="card-title">{title}</h2>
        <div className="card-body">
          <div className="flex justify-between">
            <Link to={`/product/${id}`}>
              <span className="bg-green-400 text-white p-1 rounded">
                {downloads}
              </span>
            </Link>
            <span className="bg-green-400 text-white p-1 rounded">
              {ratingAvg}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
