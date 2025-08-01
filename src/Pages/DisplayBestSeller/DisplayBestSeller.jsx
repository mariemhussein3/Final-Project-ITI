import React, { useContext } from "react";
import { ProductContext } from "../../Services/Context/Context";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function DisplayBestSeller() {
  const { products } = useContext(ProductContext);
  let ratingProducts = products.filter((item) => item.rating.rate > 4.5);
  const navigate = useNavigate();
  return (
    <>
      <div className="row flex-col text-center">
        <h2 className="text-[30px] font-caption uppercase dark:text-white text-main mt-3">
          the Best seller
        </h2>
        <div className="row mt-12 gap-x-[20px] gap-y-[50px] justify-center text-start items-center">
          {ratingProducts.map((item) => (
            <div className="item lg:w-[31%] w-full md:w-[48%]">
              <div className="img-best relative group  overflow-hidden">
                <img
                onClick={() => navigate(`/ViewDetails/${item.id}`)}
                  src={item.image}
                  className=" size-[270px] object-contain cursor-pointer flex items-center justify-center"
                  alt=""
                />
                <div className="absolute translate-y-[100%] left-0 flex items-center justify-center cursor-pointer group bg-[#ede5e1] py-[3px] px-3   transition-all duration-500 group-hover:translate-y-[-100%] "   onClick={() => navigate(`/ViewDetails/${item.id}`)}>

                  <p className="  text-main dark:text-main me-3 font-box">Show Product</p>
                  <i className="fa-solid fa-arrow-right text-[13px]  text-main "></i>

                </div>
                <span className="best-seller tracking-[1px] capitalize absolute top-2 start-2 text-hover bg-amber-50 py-1 px-3">
                  best seller
                </span>
              </div>
              <div className="about-product-best pt-6 my-2 p-5">
                <h3 className=" line-clamp-1 font-paragraph text-[16px] font-normal dark:text-white text-main">{item.title}</h3>
                <span  className=" line-clamp-1 font-paragraph text-[16px] font-normal dark:text-white text-second">{item.price} $</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
