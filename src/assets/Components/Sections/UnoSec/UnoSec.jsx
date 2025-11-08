import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addToBasket,
  removeFromBasket,
} from "../../../GlobalRedux/basketSlice";
import "./unosec.css";

const UnoSec = () => {
  const [games, setGames] = useState([]);
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredGame, setHoveredGame] = useState(null); // 👈 для hover

  const dispatch = useDispatch();
  const basketItems = useSelector((state) => state.basket.items);
  const navigate = useNavigate();

  // Загружаем игры
  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await axios.get(
          "https://6894ca1ebe3700414e1486c8.mockapi.io/Api/Khalilzade"
        );
        setGames(res.data);
      } catch (err) {
        console.error("Ошибка при загрузке:", err);
      }
    };
    fetchGames();
  }, []);

  // Избранное ❤️
  const toggleWishlist = (game) => {
    const exists = wishlist.find((g) => g.id === game.id);
    const updated = exists
      ? wishlist.filter((g) => g.id !== game.id)
      : [...wishlist, game];
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  // Корзина 🛒
  const handleAddToBasket = (game) => {
    const exists = basketItems.find((g) => g.id === game.id);
    if (exists) {
      dispatch(removeFromBasket(game.id));
    } else {
      dispatch(addToBasket(game));
    }
  };

  const goToDetail = (id) => navigate(`/detail/${id}`);

  const tabs = ["All", "Action", "RPG", "Sandbox", "Survival"];

  const gameMatchesCategory = (game, category) => {
    if (category === "All") return true;
    const text = (game.title + " " + game.description).toLowerCase();
    return text.includes(category.toLowerCase());
  };

  // Фильтрация и сортировка
  const displayedGames = games
    .filter((g) => g.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((g) => gameMatchesCategory(g, activeCategory))
    .sort((a, b) => {
      switch (sortOption) {
        case "a-z":
          return a.title.localeCompare(b.title);
        case "z-a":
          return b.title.localeCompare(a.title);
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        default:
          return 0;
      }
    });

  const getYoutubeId = (url) => {
    if (!url) return null;
    if (url.includes("youtu.be/"))
      return url.split("youtu.be/")[1].split("?")[0];
    if (url.includes("v=")) return url.split("v=")[1].split("&")[0];
    return null;
  };

  if (games.length === 0)
    return (
      <div className="loading-spinner-container">
        <div className="loading-spinner"></div>
      </div>
    );

  return (
    <>
      <div className="header-container">
        <h1 className="new-games">Nowadays Games</h1>
      </div>

      <div className="search-sort-container">
        <input
          className="search-input"
          type="text"
          placeholder="Search games..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="sort-select"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="a-z">A → Z</option>
          <option value="z-a">Z → A</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
        </select>
      </div>

      <div className="category-tabs">
        {tabs.map((t) => (
          <button
            key={t}
            className={`category-tab ${activeCategory === t ? "active" : ""}`}
            onClick={() => setActiveCategory(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="cards-grid">
        {displayedGames.map((game) => {
          const inWishlist = wishlist.find((g) => g.id === game.id);
          const inBasket = basketItems.find((g) => g.id === game.id);
          const youtubeId = getYoutubeId(game.video);
          const showVideo = hoveredGame === game.id;

          return (
            <div
              key={game.id}
              className="card"
              onMouseEnter={() => setHoveredGame(game.id)}
              onMouseLeave={() => setHoveredGame(null)}
              onClick={() => goToDetail(game.id)} // 👈 Переход по клику
              style={{ cursor: "pointer" }}
            >
              <div className="image-container">
                {showVideo && youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1`}
                    title={game.title}
                    className="game-video"
                    allow="autoplay; encrypted-media"
                    style={{ pointerEvents: "none" }}
                  ></iframe>
                ) : (
                  <img
                    src={game.image}
                    alt={game.title}
                    className="game-image"
                  />
                )}

                {/* ❤️ Кнопка */}
                <button
                  className={`heart-btn ${inWishlist ? "active" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation(); // чтобы не переходило на detail
                    toggleWishlist(game);
                  }}
                >
                  {inWishlist ? "❤️" : "🤍"}
                </button>
              </div>

              <h2 className="game-title">{game.title}</h2>
              <p className="game-description">{game.description}</p>

              <div className="price-box">
                <span className="new-price">${game.price}</span>
              </div>

              <div className="wishlist-basket">
                <button
                  className={`basket-btn ${inBasket ? "in-basket" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToBasket(game);
                  }}
                >
                  {inBasket ? "In Basket" : "Add To Basket"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default UnoSec;
