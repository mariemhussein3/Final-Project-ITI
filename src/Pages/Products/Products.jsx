import React, { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function Products() {
 const location = useLocation();
  let current = "";
    if (location.pathname === "/product") {
    current = "All Products";
  } else if (location.pathname === "/product/bestseller") {
    current = "Best Seller";}
  return (
    <>
      <div className="products py-20 flex min-h-screen items-start bg-[#FBF8F2] dark:bg-[#121212]">
        <div className="container-product mx-auto flex-col flex lg:flex-row w-[80%]">
          <div className="sidbar-products w-full md:w-[20%] mt-15 mr-4">
            <div className="mb-10">
              <Link to={"/"} className="hover:text-hover duration-300 font-paragraph dark:text-white  text-main tracking-[2px]">Home</Link>
              <i className="fa-solid fa-chevron-right text-main text-[16px] font-normal"></i>
              <span className="font-paragraph dark:text-white  text-main font-[16px] tracking-[2px]">{current}</span>
            </div>
            <h2 className=" border-b-[1px] mb-4 border-b-[rgb(201,197,196)] uppercase text-[19px] font-normal leading-[24px] font-caption pb-4 dark:text-white text-main">Browse by</h2>
            <ul className=" list-none">
              <li>
                <Link className="font-paragraph text-main dark:text-white hover:text-hover  duration-300" to="">All Products</Link>
              </li>
              <li  className='my-3'>
                <Link to={"bestseller"} className="font-paragraph dark:text-white text-main hover:text-hover  duration-300">Best Seller</Link>
              </li>
            </ul>
          </div>
         <div className="section-products w-[80%] mt-10 md:mx-auto">
              <Outlet/>
         </div>
        </div>
      </div>
    </>
  );
}
