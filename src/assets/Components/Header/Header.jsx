import React from "react";
import "./header.css";
import { FaHeart, FaShoppingBasket, FaDownload } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const basketCount = useSelector((state) => state.basket.items.length);

  const goHome = () => navigate("/");
  const goWishlist = () => navigate("/wishlist");
  const goBasket = () => navigate("/basket");
  const goLogin = () => navigate("/login");
  const goRegister = () => navigate("/register");

  return (
    <>
      <header>
        <nav>
          <div className="upper">
            <a href=""></a>
            <p></p>
          </div>
          <div className="container">
            <img
              className="steam-img"
              onClick={goHome}
              src="https://store.akamai.steamstatic.com/public/shared/images/header/logo_steam.svg?t=962016"
              alt="Steam Logo"
            />

            <ul>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    goHome();
                  }}
                  className={
                    location.pathname === "/" ? "active" : ""
                  }
                >
                  Shop
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.pathname = "/library";
                  }}
                  className={
                    location.pathname === "/library" ? "active" : ""
                  }
                >
                  Library
                </a>
              </li>

              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/community");
                  }}
                  className={
                    location.pathname === "/community" ? "active" : ""
                  }
                >
                  Community
                </a>
              </li>
            </ul>

            <div className="header-icons">
              <div className="icon-wrapper">
                <FaHeart
                  className="wishlist-icon"
                  onClick={goWishlist}
                  title="Wishlist"
                />
              </div>

              <div className="icon-wrapper basket-wrapper" onClick={goBasket}>
                <FaShoppingBasket className="basket-icon" title="Basket" />
                {basketCount > 0 && (
                  <span className="basket-count">{basketCount}</span>
                )}
              </div>
            </div>
          </div>
        </nav>

        <div className="download">
          <div className="txt">
            <div className="navbar">
              <button
                onClick={() =>
                  (window.location.href =
                    "https://store.steampowered.com/about/")
                }
                className="install-btn"
              >
                <FaDownload className="icon" /> Download Steam
              </button>
              <div className="right-section">
                <button className="login-btn" onClick={goLogin}>
                  Login
                </button>
                <button className="register-btn" onClick={goRegister}>
                  Register
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
