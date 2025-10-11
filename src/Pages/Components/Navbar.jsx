import React from "react";
import fiImg from "../../assets/fi_2111432.png";
import navImg from "../../assets/logo - Copy.png";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to='/' >Home</Link>
            </li>
            <li>
              <Link to='/products'>Apps</Link>
            </li>

            <li>
              <Link to='/installation'>Installation</Link>
            </li>
          </ul>
        </div>
        <div>
          <img src={navImg} alt="logo" className="h-10 w-10 " />
        </div>

        <Link to="/" className="btn btn-ghost text-3xl"> HERO.IO</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to='/' >Home</Link>
          </li>
          <li>
            <Link to='/products'>Apps</Link>
          </li>

          <li>
            <Link to='/installation'>Installation</Link>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <Link to='/products' className="btn bg-gradient-to-tr from-[#632EE3] to-[#9F62F2] text-white text-center">
          <span>
            <img src={fiImg} alt="" />
          </span>
          Contribute
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
