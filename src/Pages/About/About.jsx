import React from "react";
import imgAbout1 from "../../assets/GettyImages-687511962.jpg";
import imgAbout2 from "../../assets/GettyImages-1149829394.jpg";
import { motion } from "framer-motion";

export default function About() {
  return (
    <>
      <div className="about lg:pt-40 lg:pb-30 h-[120vh] lg:min-h-screen dark:bg-[#121212] ">
        <div className="container relative">
          <div className="img-about flex relative items-center justify-center z-10">
            <motion.div
              className="top-img"
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true,amount:.6}}

            >
              <img src={imgAbout2} alt="" className="lg:w-[400px] w-full" />
            </motion.div>
            <motion.div
              className="under-img relative top-30"
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true,amount:.6}}

            >
              <img src={imgAbout1} alt="" className="lg:w-[570px] w-full" />
            </motion.div>
          </div>

          <motion.div className="box-about  lg:w-[32%] w-full text-center  mb-5 lg:pt-5 lg:pb-15 px-10 bg-[#FBF8F2] dark:bg-gray-700 absolute lg:-top-50 lg:start-1/2 lg:z-30 lg:-translate-x-1/2"
           initial={{ y: 0, opacity: 0 }}
              whileInView={{ y: 100, opacity: 1 }}
              transition={{ duration: 1.5 }}
              viewport={{ once: true,amount:.6}}

          >
            <h2
              className="lg:mt-20 mt-30 dark:text-white  text-main font-box text-[38px] font-extralight leading-normal "
             
            >
              Ethically Made
            </h2>
            <p className="my-10 text-main font-normal font-sans text-[16px] leading-[30px] dark:text-white ">
              I'm a paragraph. Click here to add your own text and edit me. I’m
              a great place for you to tell a story and let your users know a
              little more about you.
            </p>
            <button className=" capitalize text-white  px-[30px] py-[8px] bg-[#AD6343] hover:bg-[#cb7854] my-3 cursor-pointer">
              learn more
            </button>
          </motion.div>
        </div>
      </div>
    </>
  );
}
