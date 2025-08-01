import React from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import Footer from '../../Components/Footer/Footer';

import { Outlet } from 'react-router-dom';
function Layout({changeTheme,theme}) {
    return (
        <>
        <div className="flex flex-col justify-between min-h-screen">
            <Navbar/>
            <Outlet/>
            <Footer/>
        </div>
        </>
    );
}

export default Layout;