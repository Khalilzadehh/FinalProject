import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./detail.css";
import { useDispatch, useSelector } from "react-redux";
import { addToBasket } from "../../GlobalRedux/basketSlice";
import { clearMessage } from "../../GlobalRedux/librarySlice";

const Detail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showVideo, setShowVideo] = useState(false); // 🎥 контролирует показ трейлера

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const message = useSelector((state) => state.library.message);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `https://6894ca1ebe3700414e1486c8.mockapi.io/Api/Khalilzade/${id}`
        );
        setProduct(res.data);
      } catch (err) {
        console.error("❌ Error loading detail:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToBasket = () => {
    dispatch(addToBasket(product));
    alert("✅ Added to Basket!");
  };

  const handleBuyNow = () => {
    localStorage.setItem("selectedGameForPayment", JSON.stringify(product));
    navigate("/payment", { state: { game: product } });
    setTimeout(() => dispatch(clearMessage()), 3000);
  };

  const getYoutubeId = (url) => {
    if (!url) return null;
    if (url.includes("youtu.be/")) return url.split("youtu.be/")[1].split("?")[0];
    if (url.includes("v=")) return url.split("v=")[1].split("&")[0];
    return null;
  };

  if (loading) return <h2 className="loading">Loading game details...</h2>;
  if (!product) return <h2 className="loading">Game not found</h2>;

  const youtubeId = getYoutubeId(product.video);

  return (
    <div className="detail-root">
      <div className="detail-container">
        <div className="detail-card">
          <div className="detail-image-wrap">
            {!showVideo ? (
              <img
                src={product.image}
                alt={product.title}
                className="detail-image"
              />
            ) : youtubeId ? (
              <iframe
                className="detail-video"
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1`}
                title={product.title}
                allow="autoplay; encrypted-media"
              ></iframe>
            ) : (
              <p>No video available</p>
            )}
          </div>

          {youtubeId && (
            <button
              className="watch-trailer-btn"
              onClick={() => setShowVideo(!showVideo)}
            >
              {showVideo ? "Hide Trailer" : "🎥 Watch Trailer"}
            </button>
          )}

          <div className="detail-info">
            <h1 className="detail-title">{product.title}</h1>
            <p className="detail-description">{product.description}</p>
            <p className="detail-price">${product.price}</p>

            <div className="detail-buttons">
              <button className="basket-btn" onClick={handleAddToBasket}>
                🛒 Add to Basket
              </button>
              <button className="buy-btn" onClick={handleBuyNow}>
                💾 Buy Now
              </button>
            </div>

            {message && (
              <p
                className={`detail-message ${
                  message.includes("already") ? "error" : "success"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
