import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Wishlist from "./assets/Components/Wishlist/Wishlist";
import ProductCarousel from "./assets/Components/ProductCarusel/ProductCarousel";
import Basket from "./assets/Components/Basket/Basket";
import Header from "./assets/Components/Header/Header";
import Detail from "./assets/Components/Detail/Detail";
import Footer from "./assets/Components/Footer/Footer";
import Register from "./assets/Components/Auth/Register";
import Login from "./assets/Components/Auth/Login";
import ForgotPassword from "./assets/Components/Auth/ForgotPassword";
import UnoSec from "./assets/Components/Sections/UnoSec/UnoSec";
import Profile from "./assets/Components/Profile/Profile";
import AdminPanel from "./assets/Components/AdminPanel/AdminPanel";
import Library from "./assets/Components/Library/Library";
import Payment from "./assets/Components/Payment/Payment";
import Community from "./assets/Components/Comunity/Comunity";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={
            <>
              <ProductCarousel />
              <UnoSec />
            </>
          }
        />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/basket" element={<Basket />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/library" element={<Library />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/community" element={<Community />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
