import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Context, { ProductContext } from "../../Services/Context/Context";
export default function BestSeller() {
  const { products } = useContext(ProductContext);

  const navigate = useNavigate();
  let ratingProducts = products.filter((item) => item.rating.rate > 4.5);
  return (
    <>
      <div className="best-seller py-20 md:mt-25 lg:mt-0">
        <div className="container">
          <div className="collection flex flex-col justify-center items-center">
            <div className="content-best text-center mb-10">
              <h2 className=" font-caption font-normal text-[30px] text-main dark:text-white">
                OUR BEST SELLERS
              </h2>
              <span className="font-paragraph text-[16px] font-normal text-main dark:text-white ">
                Don't Miss Out
              </span>
            </div>
            <div className="row justify-center gap-x-[22px] gap-y-[50px]">
              {ratingProducts.map((item) => (
                <div
                  key={item.id}
                  className="item lg:w-[32%] w-full md:w-[45%]"
                >
                  <div className="img-best relative group  overflow-hidden">
                    <img
                      onClick={() => navigate(`/ViewDetails/${item.id}`)}
                      src={item.image}
                      className=" size-[270px] object-contain cursor-pointer flex items-center justify-center"
                      alt=""
                    />
                    <div
                      className="absolute translate-y-[300%] left-0 flex items-center justify-center cursor-pointer group bg-[#ede5e1] py-[3px] px-3   transition-all duration-500 group-hover:translate-y-[-100%] "
                      onClick={() => navigate(`/ViewDetails/${item.id}`)}
                    >
                      <p className="  text-main dark:text-main me-3 font-box">
                        Show Product
                      </p>
                      <i className="fa-solid fa-arrow-right text-[13px]  text-main "></i>
                    </div>
                    <span className="best-seller text-[13px] tracking-[2px] capitalize absolute top-2 start-2 text-amber-700 bg-amber-50 dark:text-white  dark:bg-black  py-1 px-3">
                      best seller
                    </span>
                  </div>
                  <div className="about-product-best pt-6 my-2 p-5 ">
                    <h3 className="font-paragraph text-[16px] font-normal dark:text-white  text-main line-clamp-1 w-[140px]  leading-[1.4rem">
                      {item.title}
                    </h3>
                    <span className="font-paragraph text-[16px] font-normal dark:bg-black text-second dark:text-white ">
                      {item.price} $
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate("/product/bestseller")}
              className=" btn bg-[#AD6343] leading-[24px] font-box text-[16px] text-white px-10  py-3 cursor-pointer mt-10 hover:bg-white hover:text-black hover:outline-1 hover:border-black  transition-all duration-200"
            >
              Shop Best Seller
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
