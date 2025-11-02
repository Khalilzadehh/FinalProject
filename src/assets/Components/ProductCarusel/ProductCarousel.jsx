import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToBasket, removeFromBasket } from "../../GlobalRedux/basketSlice";
import "./prodcar.css";

const ProductCarousel = () => {
  const [games, setGames] = useState([]);
  const [index, setIndex] = useState(0);
  const [transition, setTransition] = useState(false);
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  );

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const basketItems = useSelector((state) => state.basket.items);

  const goToDetail = (id) => navigate(`/detail/${id}`);

  // Получаем данные с API
  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await axios.get(
          "https://6894ca1ebe3700414e1486c8.mockapi.io/Api/Khalilzade"
        );
        const updated = res.data.map((game, i) =>
          i === 1 || i === 3
            ? { ...game, discount: (game.price * 0.8).toFixed(2) }
            : game
        );
        setGames(updated);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchGames();
  }, []);

  useEffect(() => {
    if (games.length === 0) return;
    const interval = setInterval(() => handleNext(), 3500);
    return () => clearInterval(interval);
  }, [games]);

  const handleNext = () => {
    setTransition(true);
    setTimeout(() => {
      setIndex((prev) => (prev + 4) % games.length);
      setTransition(false);
    }, 400);
  };

  const handlePrev = () => {
    setTransition(true);
    setTimeout(() => {
      setIndex((prev) => (prev - 4 + games.length) % games.length);
      setTransition(false);
    }, 400);
  };

  const toggleWishlist = (game) => {
    const exists = wishlist.find((g) => g.id === game.id);
    const updatedWishlist = exists
      ? wishlist.filter((g) => g.id !== game.id)
      : [...wishlist, game];
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  const handleAddToBasket = (game) => {
    const exists = basketItems.find((g) => g.id === game.id);
    if (exists) {
      dispatch(removeFromBasket(game.id));
    } else {
      dispatch(addToBasket(game));
    }
  };

  if (games.length === 0)
    return (
      <div className="loading-spinner-container">
        <div className="loading-spinner"></div>
      </div>
    );

  const currentGames = games
    .slice(index, index + 4)
    .concat(
      index + 4 > games.length ? games.slice(0, (index + 4) % games.length) : []
    );

  return (
    <>
      <div className="header-container">
        <h1 className="new-games">NEW GAMES</h1>
      </div>

      <div className="carousel-container">
        <button className="btn btn-left" onClick={handlePrev}>
          ◀
        </button>

        <div className={`cards-wrapper ${transition ? "slide" : ""}`}>
          {currentGames.map((game) => {
            const inWishlist = wishlist.find((g) => g.id === game.id);
            const inBasket = basketItems.find((g) => g.id === game.id);

            return (
              <div key={game.id} className="card">
                <div className="image-container">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="game-image"
                    style={{ cursor: "pointer" }}
                    onClick={() => goToDetail(game.id)}
                  />
                  <button
                    className={`heart-btn ${inWishlist ? "active" : ""}`}
                    onClick={() => toggleWishlist(game)}
                  >
                    {inWishlist ? "❤️" : "🤍"}
                  </button>
                </div>

                <h2 className="game-title">{game.title}</h2>
                <p className="game-description">{game.description}</p>

                <div className="price-box">
                  {game.discount ? (
                    <>
                      <span className="old-price">${game.price}</span>
                      <span className="new-price">${game.discount}</span>
                      <span className="discount-label">-20%</span>
                    </>
                  ) : (
                    <span className="new-price">${game.price}</span>
                  )}
                </div>

                <div className="wishlist-basket">
                  <button
                    className={`basket-btn ${inBasket ? "in-basket" : ""}`}
                    onClick={() => handleAddToBasket(game)}
                  >
                    {inBasket ? "In Basket" : "Add To Basket"}
                  </button>
                  <button
                    className="detail-btn"
                    onClick={() => goToDetail(game.id)}
                  >
                    Go To Detail
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button className="btn btn-right" onClick={handleNext}>
          ▶
        </button>
      </div>
    </>
  );
};

export default ProductCarousel;
