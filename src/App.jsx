import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Pages/Layout/Layout";
import Products from "./Pages/Products/Products";
import About from "./Pages/About/About";
import Error from "./Pages/Error/Error";
import BestSeller from "./Pages/BestSeller/BestSeller";
import DisplayBestSeller from "./Pages/DisplayBestSeller/DisplayBestSeller";
import AllProducts from "./Pages/AllProducts/AllProducts";
import Context from "./Services/Context/Context";
import ContextProvider from "./Services/Context/Context";
import ViewDetails from "./Pages/Viewdetails/Viewdetails";
import Home from "./Pages/Home/Home";

function App() {
  const [theme, setTheme] = useState("light")
  let changeTheme=()=>{
if(theme==='dark')
  setTheme('light')
else
  setTheme('dark')

  }
  let routes = createBrowserRouter([
    {
      path: "",
      element: <Layout></Layout>,
      children: [
        { index: "true", element: <Home></Home> },
        {
          path: "/about",
          element: <About></About>,
        },
        {
          path: "/product",
          element: <Products></Products>,
          children: [
             { index: true, element: <AllProducts></AllProducts> },
            { path: "bestseller", element: <DisplayBestSeller></DisplayBestSeller> },
          ],
        },
         {
          path: "/viewdetails/:id",
          element: <ViewDetails></ViewDetails>,
        },
        
        { path: "*", element: <Error></Error> },
      ],
    },
   
  ]);
  return (
    <>
     <div className={theme==='dark'?'dark':""}>
      <div className="box-theme bg-[#AD6343]  px-4 pt-[10px] pb-[8px] fixed z-50 top-[38%] right-0">
        <label className="inline-flex items-center cursor-pointer ms-2">
            <input
              type="checkbox"
              onChange={changeTheme}
              className="sr-only peer"
            />
            <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-gray-500 dark:peer-focus:ring-gray-500 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-500 dark:peer-checked:bg-gray-500" />
            <span className="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300">
              {theme === "dark" ? (
                <i className="fa-solid fa-sun"></i>
              ) : (
                <i className="fa-solid fa-moon"></i>
              )}
            </span>
          </label>
      </div>
       <ContextProvider>
          <RouterProvider router={routes}></RouterProvider>
      </ContextProvider>
     </div>
    
    </>
  );
}

export default App;
