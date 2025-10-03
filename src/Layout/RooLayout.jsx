import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";
import LoadingSpinner from "../Components/LoadingSpinner";
import { useState } from "react";
import { CartContext } from "../Provider/CartContext";

const RooLayout = () => {
  const [cart, setCart] = useState([]);
  const navigation = useNavigation();
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      <header>
        <Navbar></Navbar>
      </header>
      {navigation?.state === "loading" ? (
        <LoadingSpinner></LoadingSpinner>
      ) : (
        <main className="min-h-[calc(100vh-285px)] container mx-auto">
          <Outlet></Outlet>
        </main>
      )}
      <footer>
        <Footer></Footer>
      </footer>
    </CartContext.Provider>
  );
};

export default RooLayout;
