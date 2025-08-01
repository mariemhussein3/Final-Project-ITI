import React, { useContext, useEffect, useState } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import { ProductContext } from "../../Services/Context/Context";
import { Link, useParams } from "react-router-dom";

export default function ViewDetails() {
  let { getId } = useContext(ProductContext);
  let { id } = useParams();
  let [product, setProduct] = useState();
  let [counter, setCounter] = useState(0);
  let [desc, setdesc] = useState(false);
  let [loading, setLoading] = useState(true);

  let { addToCart } = useContext(ProductContext);
  async function fetchProduct() {
    let data = await getId(id);
    setProduct(data);
    setLoading(false);
    // console.log(data);
  }
  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (!product) {
    return <div>Product not found</div>;
  }
  let increaseCounter = () => {
    setCounter(counter + 1);
  };
  let decreaseCounter = () => {
    if (counter === 0) return;
    setCounter(counter - 1);
  };
  return (
    <>
      <Navbar></Navbar>
      <div className="dark:bg-[#121212]">
        <div className="w-[50%] mx-auto min-h-screen flex mt-20  lg:mt-0 items-center justify-center ">
          <div className="row justify-between items-start lg:flex-row flex-col">
            <div className="lg:w-[40%] flex flex-col items-center gap-6">
              <div className="img-details ">
                <img src={product.image} alt="" className="w-full" />
              </div>
              <div className="">
                <ul className="list-unstyled flex items-center justify-start gap-5 ">
                  <li>
                    <Link to="https://facebook.com">
                      <i className="fa-brands  fa-facebook hover:text-hover text-[19px] size-[45px] dark:text-white text-main  flex items-center justify-center text-center"></i>
                    </Link>
                  </li>
                  <li>
                    <Link  to="https://twitter.com">
                      <i className="fa-brands fa-twitter dark:text-white hover:text-hover text-[19px] size-[45px] text-main  flex items-center justify-center text-center"></i>
                    </Link>
                  </li>
                  <li>
                    <Link  to="https://linkedin.com">
                      <i className="fa-brands fa-linkedin dark:text-white hover:text-hover text-[19px] size-[45px] text-main  flex items-center justify-center text-center"></i>
                    </Link>
                  </li>
                  <li>
                    <Link  to="https://globe.com">
                      <i className="fa-solid fa-globe dark:text-white hover:text-hover text-[19px] size-[45px] text-main  flex items-center justify-center text-center"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="details-info lg:w-[42%] ">
              <h3 className="line-clamp-1 font-box text-[18px] leading-[1.4rem] font-bold dark:text-white text-main my-6">
                {product.title}
              </h3>
              <span className="font-paragraph text-[16px] font-normal dark:text-white text-second">
                ${product.price}
              </span>
              <div className="Quantity my-7">
                <button className="border px-5 py-1 flex items-center justify-center gap-3 cursor-pointer">
                  <i
                    className={`fa-solid fa-minus cursor-pointer text-[12px]  ${
                      counter
                        ? "text-main dark:text-white"
                        : "text-[#a7a5a5] dark:text-white"
                    }`}
                    onClick={() => decreaseCounter()}
                  ></i>
                  <span className="dark:text-white">{counter}</span>
                  <i
                    className="fa-solid fa-plus  cursor-pointer text-[12px] dark:text-white"
                    onClick={() => increaseCounter()}
                  ></i>
                </button>
              </div>
              <div className=" add-to-cart dark:text-white text-main ">
                <button className="capitalize mb-7 border  py-2 text-center w-full cursor-pointer hover:underline">
                  add to cart
                </button>
              </div>
              <div className="des relative">
                <div
                  className="arrow-des flex justify-between items-center cursor-pointer "
                  onClick={() => setdesc(!desc)}
                >
                  <h3 className=" uppercase my-5 dark:text-white text-main font-box text-[18px]">
                    product info
                  </h3>
                  <i
                    className={desc ? "fa-solid fa-minus " : "fa-solid fa-plus"}
                  ></i>
                </div>
                <div className="absolute top-15 ">
                  {desc && (
                    <p className=" leading-[32px] dark:text-white text-second font-box text-[15px] py-5">
                      {product.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
