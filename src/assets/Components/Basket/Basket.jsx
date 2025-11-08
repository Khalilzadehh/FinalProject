import React, { useEffect, useState } from "react";
import axios from "axios";
import "./basket.css";
import { useDispatch } from "react-redux";
import { clearBasket, removeFromBasket } from "../../GlobalRedux/basketSlice";
import { useNavigate } from "react-router-dom";

const Basket = () => {
  const [basket, setBasket] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const savedPromoCode = localStorage.getItem("promoCode") || "FREE100";

  useEffect(() => {
    const storedBasket = JSON.parse(localStorage.getItem("basket")) || [];

    if (storedBasket.length === 0) {
      setBasket([]);
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          "https://68fa0828ef8b2e621e7e83a9.mockapi.io/FPA"
        );
        const updatedBasket = storedBasket
          .map((item) => data.find((p) => p.id === item.id))
          .filter(Boolean);
        setBasket(updatedBasket);
      } catch (error) {
        console.error("Error loading basket:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleContinueShopping = () => navigate("/");

  const goToDetail = (id) => navigate(`/detail/${id}`);

  const handleApplyPromo = () => {
    if (!promoCode) return alert("Введите промокод");
    if (promoCode.toUpperCase() === savedPromoCode.toUpperCase()) {
      setDiscountApplied(true);
      alert("✅ Promo code applied! 100% discount.");
    } else {
      alert("❌ Invalid promo code");
    }
  };

  const handleRemoveItem = (id) => {
    const updatedBasket = basket.filter((item) => item.id !== id);
    setBasket(updatedBasket);
    localStorage.setItem(
      "basket",
      JSON.stringify(updatedBasket.map((item) => ({ id: item.id })))
    );
    dispatch(removeFromBasket(id));
  };

  const handleClearBasket = () => {
    if (window.confirm("Are you sure you want to clear all games?")) {
      setBasket([]);
      localStorage.removeItem("basket");
      dispatch(clearBasket());
    }
  };

  const handleBuyNow = (game) => {
    const library = JSON.parse(localStorage.getItem("library")) || [];
    const alreadyAdded = library.find((item) => item.id === game.id);

    if (alreadyAdded) {
      alert("⚠️ This game is already in your Library!");
    } else {
      const updatedLibrary = [...library, game];
      localStorage.setItem("library", JSON.stringify(updatedLibrary));
      alert("🎮 Game Added To Your Library!");
      navigate("/library");
    }
  };

  const discountedPrice = basket.reduce((sum, item) => {
    if (discountApplied) return 0;
    if (item.discount) return sum + item.price * (1 - item.discount / 100);
    return sum + item.price;
  }, 0);

  if (loading)
    return (
      <div className="basket-loading-container">
        <div className="basket-spinner"></div>
      </div>
    );

  return (
    <div className="popup">
      <div className="popup-header">
        <h2 className="popup-title">🛍️ Your Game Basket</h2>
        {basket.length > 0 && (
          <button className="clear-all" onClick={handleClearBasket}>
            Clear All ✖
          </button>
        )}
      </div>

      {basket.length === 0 ? (
        <div className="popup-empty">🎮 Your basket is empty</div>
      ) : (
        <>
          <div className="popup-list">
            {basket.map((item) => (
              <div key={item.id} className="popup-item">
                <img src={item.image} alt={item.title} className="popup-img" />
                <div className="popup-info">
                  <h3>{item.title}</h3>
                  <p className="popup-price">
                    ${discountApplied
                      ? 0
                      : item.discount
                      ? (item.price * (1 - item.discount / 100)).toFixed(2)
                      : item.price.toFixed(2)}
                  </p>
                  <div className="popup-buttons-row">
                    <button
                      className="popup-go-detail"
                      onClick={() => goToDetail(item.id)}
                    >
                      Details
                    </button>
                    <button
                      className="popup-buy"
                      onClick={() => handleBuyNow(item)}
                    >
                      Buy Now 💳
                    </button>
                    <button
                      className="popup-remove"
                      onClick={() => handleRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="promo-container">
            <input
              type="text"
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="promo-input"
            />
            <button className="promo-apply" onClick={handleApplyPromo}>
              Apply
            </button>
          </div>

          <div className="popup-total">
            <h3>Total: ${discountedPrice.toFixed(2)}</h3>
          </div>

          <div className="popup-buttons">
            <button className="popup-continue" onClick={handleContinueShopping}>
              🛒 Continue Shopping
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Basket;
