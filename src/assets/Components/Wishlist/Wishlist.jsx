import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./wishlist.css";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    const parsed = stored.map((game) => ({
      ...game,
      price: parseFloat(game.price),
      discount: game.discount ? parseFloat(game.discount) : null,
    }));
    setWishlist(parsed);
  }, []);

  const removeFromWishlist = (id, e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const goToDetail = (id) => {
    navigate(`/detail/${id}`);
  };

  if (wishlist.length === 0) {
    return (
      <div className="steam-layout">
        <div className="steam-panel">
          <h1 className="steam-title">🎮 Your Game Basket</h1>
          <p className="basket-empty">🧺 Basket is Empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="steam-layout">
      <div className="steam-panel">
        <h1 className="steam-title">🎮 Your Wishlist</h1>

        <div className="wishlist-grid">
          {wishlist.map((game) => (
            <div
              key={game.id}
              className="wishlist-card"
              onClick={() => goToDetail(game.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") goToDetail(game.id);
              }}
              style={{ cursor: "pointer" }}
            >
              <img
                src={game.image}
                alt={game.title}
                className="wishlist-img"
                onClick={(e) => {
                  e.stopPropagation();
                  goToDetail(game.id);
                }}
              />

              <div className="wishlist-info">
                <h3
                  onClick={(e) => {
                    e.stopPropagation();
                    goToDetail(game.id);
                  }}
                >
                  {game.title}
                </h3>

                <div className="price-box">
                  {game.discount ? (
                    <>
                      <span className="old-price">${game.price.toFixed(2)}</span>
                      <span className="new-price">${game.discount.toFixed(2)}</span>
                      <span className="discount-label">
                        -
                        {Math.round(
                          ((game.price - game.discount) / game.price) * 100
                        )}
                        %
                      </span>
                    </>
                  ) : (
                    <span className="new-price">${game.price.toFixed(2)}</span>
                  )}
                </div>

                <div className="bottom-section">
                  <span className="wishlist-date">🕓 Added: 15.12.2024</span>

                  <div className="button-group">
                    <button
                      className="buy-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate("/payment", { state: { game } });
                      }}
                    >
                      Buy Now
                    </button>

                    <button
                      className="remove-btn"
                      onClick={(e) => removeFromWishlist(game.id, e)}
                    >
                      Remove ✖
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
