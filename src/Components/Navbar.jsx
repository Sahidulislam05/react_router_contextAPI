import React, { use } from "react";
import { Link } from "react-router";
import ThemeToggle from "./ThemeToggle";
import { ShoppingCart } from "lucide-react";
import { CartContext } from "../Provider/CartContext";


const Navbar = () => {
  const {cart, setCart} = use(CartContext);
  
  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar container mx-auto  ">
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/home">Home </Link>
              </li>
              <li>
                <Link to="/contact"> Contact </Link>
              </li>
              <li>
                <Link to="/about"> About </Link>
              </li>
              <li>
                <Link to="/cart">
                  {" "}
                  <ShoppingCart />{" "}
                </Link>
              </li>
            </ul>
          </div>
          <a className="btn btn-ghost text-3xl font-bold">Our Plant </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <Link className="text-xl font-semibold" to="/home">
                Home{" "}
              </Link>
            </li>
            <li>
              <Link className="text-xl font-semibold" to="/contact">
                {" "}
                Contact{" "}
              </Link>
            </li>
            <li>
              <Link className="text-xl font-semibold" to="/about">
                {" "}
                About{" "}
              </Link>
            </li>
            <li>
              <Link className="text-xl font-semibold relative" to="/cart">
                <ShoppingCart />
                <p className="absolute -top-1 -right-1"> {cart.length} </p>
              </Link>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <ThemeToggle></ThemeToggle>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
