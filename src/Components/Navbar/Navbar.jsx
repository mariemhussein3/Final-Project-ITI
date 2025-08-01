import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ProductContext } from "../../Services/Context/Context";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cart } = useContext(ProductContext);

  return (
    <>
      <nav className="bg-white  dark:bg-[#242424] border-gray-200 py-3  fixed top-0 right-0 left-0  z-40">
        <div className="max-w-screen-xl container flex flex-wrap items-center justify-between mx-auto py-2">
          <NavLink
            to=""
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <p className="tracking-[0.2em] font-bold font-box text-third dark:text-white leading-[1.2em] text-[28px]">
              ETHKL
            </p>
          </NavLink>
          <button
            onClick={() => setOpen(!open)}
            data-collapse-toggle="navbar-default"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:focus:ring-gray-600  cursor-pointer"
            aria-controls="navbar-default"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
          <div
            className={`${
              open ? "flex" : "hidden"
            } w-full md:flex md:w-auto  justify-between items-center gap-3`}
            id="navbar-default"
          >
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0  dark:border-gray-700 gap-5 w-[90%]">
              <li>
                <NavLink
                  to="/"
                  className="block  px-3   rounded-sm md:bg-transparent  md:p-0 font-normal  leading-[50px] hover:text-hover text-navbar dark:text-white dark:hover:text-white"
                  aria-current="page"
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className="block  px-3   rounded-sm md:bg-transparent  md:p-0  leading-[50px]  md:dark:text-black text-navbar lg:dark:text-white dark:hover:text-white hover:text-hover transition-all duration-300 font-normal text-[16px] font-box"
                  aria-current="page"
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/product"
                  className="block  px-3   rounded-sm md:bg-transparent  md:p-0  leading-[50px] md:dark:text-black text-navbar lg:dark:text-white dark:hover:text-white hover:text-hover transition-all duration-300 font-normal text-[16px] font-box"
                  aria-current="page"
                >
                  Products
                </NavLink>
              </li>
            </ul>
            <NavLink to="">
              <div className="relative w-[3%] ml-3">
                <i className="fa-solid fa-cart-shopping dark:text-white text-main "></i>
              </div>
            </NavLink>
          </div>
        </div>
      </nav>
    </>
  );
}
