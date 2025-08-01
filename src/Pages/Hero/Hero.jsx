import React from "react";
import style from "./hero.module.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
export default function Hero() {
  const navigate = useNavigate();
  return (
    <>
      <div className="hero-section min-h-screen my-20 py-20 bg-[#FBF8F2] dark:bg-[#121212] ">
        <div className="container flex flex-col  items-center justify-center">
          <div className="text-center w-full">
            <motion.h1 
             initial={{ y: 0, opacity: 0 }}
              whileInView={{ y: 5, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true,amount:.6}}
            className=" tracking-[0.1em] font-box text-[50px] leading-[1.5em] text-third dark:text-white">
              Sustainable. Beautiful. Ethical.
            </motion.h1>
            <button
              onClick={() => navigate("/product")}
              className="btn capitalize text-white dark:text-white px-[30px] py-[8px] bg-[#AD6343] hover:bg-[#cb7854] my-7 cursor-pointer"
            >
              shop now
            </button>
          </div>
        </div>
        <div
          className={`${style.bg} bg-cover bg-center bg-no-repeat h-[70vh] w-[75%] lg:w-[80%] mx-auto`}
        ></div>
      </div>
    </>
  );
}
