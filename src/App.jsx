import React from "react";
import Navbar from "./componets/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./componets/Home/Home";
import Shop from "./componets/Shop/Shop";
import About from "./componets/About/About";
import Contact from "./componets/Contact/Contact";
import Pro from "./componets/Shop/Pro";
import { UserProvider } from "./Context/UserContext";
import Cart_Page from "./componets/cart/Cart_Page";
import Footer from "./componets/Footer";
const App = () => {
  return (
    <>
      <UserProvider>
        <BrowserRouter>
          <Navbar  />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/pro/:id/:category" element={<Pro />} />
            <Route path="/cart_page" element={<Cart_Page/>} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </UserProvider>
    </>
  );
};

export default App;
