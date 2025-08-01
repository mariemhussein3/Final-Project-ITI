import React, { useContext, useState } from "react";
import { ProductContext } from "../../Services/Context/Context";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default function AllProducts() {
  const { products } = useContext(ProductContext);
  const [updateText, setUpdateText] = useState("Recommended");
  const [sortProduct, setSortProduct] = useState();
  const [isopen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  let handleSorted = (item) => {
    let sortedProducts = structuredClone(products);
    if (item == "low") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (item == "high") {
      sortedProducts.sort((a, b) => b.price - a.price);
    }
    setSortProduct(sortedProducts);
  };

  return (
    <>
      <div className="w[80%] mx-auto ">
        <div className="row">
          <div className="caption-product my-7 w-[70%]">
            <h2 className="text-[28px] font-caption uppercase text-main dark:text-white">
              All Products
            </h2>
            <p className="pt-[4px] pb-[2px] text-main dark:text-white leading-[27px] font-box ">
              This is your category description. It’s a great place to tell
              customers what this category is about, connect with your audience
              and draw attention to your products.
            </p>
          </div>
        </div>
      </div>
      <div className="row justify-between my-3 items-start">
        <div className="count-products">
          <span className="text-[14px] font-box dark:text-white text-fourth m">
            {products.length} products
          </span>
        </div>
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isopen)}
            id="dropdownDefaultButton"
            data-dropdown-toggle="dropdown"
            className="text-main dark:text-white focus:outline-none font-light rounded-lg text-sm px-5 py-2.5 cursor-pointer
              text-center inline-flex justify-center items-center text-[16px] font-box"
            type="button"
          >
            Sort by: {updateText}
            <svg
              className="w-10 h-10 ms-3 "
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 6"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="m1 1 4 4 4-4"
              />
            </svg>
          </button>
          <div
            id="dropdown"
            className={`absolute right-0 mt-5 z-10 w-3/4 ${
              isopen ? "block" : "hidden"
            } bg-white divide-y divide-gray-100   `}
          >
            <ul
              className="pt-4 pb-10 text-sm text-main dark:bg-[#121212]  dark:text-gray-200 border-[1px] border-[rgb(182,181,181)]  shadow-second shadow-lg "
              aria-labelledby="dropdownDefaultButton"
            >
              <li
                onClick={() => {
                  handleSorted("Recommended");
                  setIsOpen(false);
                }}
              >
                <Link
                  to="#"
                  className="block px-4 py-2 hover:bg-[#FBF8F2] dark:text-white text-main dark:hover:text-white text-[16px] font-box"
                >
                  Recommended
                </Link>
              </li>
              <li
                onClick={() => {
                  setUpdateText("To Low Price");
                  handleSorted("low");
                  setIsOpen(false);
                }}
              >
                <Link
                  to="#"
                  className="block px-4 py-2 dark:text-white  hover:bg-[#FBF8F2] text-main dark:hover:text-white text-[16px] font-box"
                >
                  To Low Price
                </Link>
              </li>

              <li
                onClick={() => {
                  setUpdateText("to High price");
                  handleSorted("high");
                  setIsOpen(false);
                }}
              >
                <Link
                  to="#"
                  className="block px-4 py-2  hover:bg-[#FBF8F2] dark:text-white dark:hover:text-white text-[16px] font-box text-main"
                >
                  To High Price
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="row gap-y-[60px] gap-x-[18px]">
        {(sortProduct || products).map((item) => (
          <div key={item.id} className=" lg:w-[32%] w-full  md:w-[48%]">
            <div className="img-best relative  group  overflow-hidden">
              <img
                onClick={() => navigate(`/ViewDetails/${item.id}`)}
                src={item.image}
                className="size-[270px] object-contain cursor-pointer flex items-center justify-center"
                alt=""
              />
              <div
                className="absolute translate-y-[100%] left-0 flex items-center justify-center cursor-pointer group bg-[#ede5e1] py-[3px] px-3   
                transition-all duration-500 group-hover:translate-y-[-100%] "
                onClick={() => navigate(`/ViewDetails/${item.id}`)}
              >
                <p className="  text-main dark:text-main me-3 font-box">
                  Show Product
                </p>
                <i className="fa-solid fa-arrow-right text-[13px]  text-main "></i>
              </div>
              {item.rating.rate > 4.5 && (
                <span className="best-seller tracking-[1px] capitalize absolute top-2 start-2 text-amber-700 bg-amber-50 py-1 px-3">
                  best seller
                </span>
              )}
            </div>

            <div className="about-product pt-6 my-2 p-5">
              <h3 className=" line-clamp-1 font-paragraph text-[16px] font-normal dark:text-white text-main">
                {item.title}
              </h3>
              <span className=" font-paragraph text-[16px] font-normal dark:text-white text-second">
                ${item.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
