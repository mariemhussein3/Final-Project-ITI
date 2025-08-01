import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";
import Loader from "../../Pages/Loader/Loader";
export let ProductContext = createContext();

export default function Context({ children }) {
  const baseUrl = `https://fakestoreapi.com/products`;
  let [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);


  async function getApi() {
    try {
    const response = await axios.get(`https://fakestoreapi.com/products`);
      setProducts(response.data);
      setLoading(false);

    } catch {
      console.log("error");
    }
  }
  async function getId(id) {
    try {
      const response = await axios.get(`${baseUrl}/${id}`);
      console.log(response.data);

      return response.data;
      
    } catch {
      console.log("error");
    }
  }
  useEffect(() => {
    getApi();
  }, []);
    if (loading) {
    return (
     <Loader></Loader>
    );
  }

  return (
    <>
      <ProductContext.Provider value={{ products, getId}}>
        {children}
      </ProductContext.Provider>
    </>
  );
}
