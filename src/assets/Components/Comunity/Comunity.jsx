import React, { useEffect, useState } from "react";
import axios from "axios";
import "./comunity.css";
import { FaTrash, FaStar } from "react-icons/fa";

const Community = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentInputs, setCommentInputs] = useState({});
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  // ======== Auto login as user ========
  useEffect(() => {
    if (!currentUser) {
      const defaultUser = {
        username: "User",
        email: "user@gmail.com",
        role: "user",
      };
      setCurrentUser(defaultUser);
      localStorage.setItem("currentUser", JSON.stringify(defaultUser));
    }
  }, [currentUser]);

  // ======== Load games & comments ========
  useEffect(() => {
    const savedComments = JSON.parse(localStorage.getItem("gameComments")) || {};
    const savedRatings = JSON.parse(localStorage.getItem("gameRatings")) || {};

    axios
      .get("https://6894ca1ebe3700414e1486c8.mockapi.io/Api/Khalilzade")
      .then((res) => {
        const data = res.data;
        const gamesWithExtras = data.map((game) => ({
          ...game,
          comments: savedComments[game.id] || [],
          ratings: savedRatings[game.id] || [],
        }));
        setGames(gamesWithExtras);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setGames([]);
        setLoading(false);
      });
  }, []);

  // ======== Add comment ========
  const handleAddComment = (gameId) => {
    const text = commentInputs[gameId];
    if (!text || !text.trim()) return;

    const newComment = {
      id: Date.now(),
      name: currentUser ? currentUser.username : "Anonymous",
      email: currentUser ? currentUser.email : null,
      text,
    };

    const updatedGames = games.map((game) => {
      if (game.id === gameId) {
        return { ...game, comments: [newComment, ...(game.comments || [])] };
      }
      return game;
    });

    setGames(updatedGames);
    const savedComments = JSON.parse(localStorage.getItem("gameComments")) || {};
    const updatedComments = {
      ...savedComments,
      [gameId]: [newComment, ...(savedComments[gameId] || [])],
    };
    localStorage.setItem("gameComments", JSON.stringify(updatedComments));
    setCommentInputs((prev) => ({ ...prev, [gameId]: "" }));
  };

  // ======== Delete comment (author or admin) ========
  const handleDeleteComment = (gameId, commentId, commentEmail) => {
    if (!currentUser) return alert("Только авторизованные пользователи могут удалять комментарии!");
    if (currentUser.role !== "admin" && currentUser.email !== commentEmail) {
      return alert("Вы можете удалить только свой комментарий!");
    }

    const updatedGames = games.map((game) => {
      if (game.id === gameId) {
        return { ...game, comments: game.comments.filter((c) => c.id !== commentId) };
      }
      return game;
    });
    setGames(updatedGames);

    const savedComments = JSON.parse(localStorage.getItem("gameComments")) || {};
    const updatedComments = {
      ...savedComments,
      [gameId]: savedComments[gameId].filter((c) => c.id !== commentId),
    };
    localStorage.setItem("gameComments", JSON.stringify(updatedComments));
  };

  // ======== Handle rating ========
  const handleRate = (gameId, ratingValue) => {
    if (!currentUser) return alert("Авторизуйтесь, чтобы поставить оценку!");

    const savedRatings = JSON.parse(localStorage.getItem("gameRatings")) || {};
    const existingRatings = savedRatings[gameId] || [];

    const userEmail = currentUser.email;
    const updatedRatings = existingRatings.filter((r) => r.email !== userEmail);
    updatedRatings.push({ email: userEmail, value: ratingValue });

    savedRatings[gameId] = updatedRatings;
    localStorage.setItem("gameRatings", JSON.stringify(savedRatings));

    const updatedGames = games.map((g) =>
      g.id === gameId ? { ...g, ratings: updatedRatings } : g
    );
    setGames(updatedGames);
  };

  const getAverageRating = (ratings) => {
    if (!ratings || ratings.length === 0) return 0;
    const total = ratings.reduce((sum, r) => sum + r.value, 0);
    return (total / ratings.length).toFixed(1);
  };

  const getUserRating = (ratings, email) => {
    const r = ratings.find((r) => r.email === email);
    return r ? r.value : 0;
  };

  if (loading) {
    return (
      <div className="community-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="community-page">
      <h1 className="community-title">Community</h1>

      <div className="community-grid">
        {games.map((game) => {
          const avgRating = getAverageRating(game.ratings);
          const userRating = getUserRating(game.ratings, currentUser?.email);

          return (
            <div className="community-card" key={game.id}>
              <div className="community-user">
                <div>
                  <h3>{game.title}</h3>
                  <p>{game.description || "Game description"}</p>
                </div>
              </div>

              {game.image && <img className="community-img" src={game.image} alt={game.title} />}

              {/* Rating system */}
              <div className="rating-section">
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={`star ${star <= userRating ? "active" : ""}`}
                      onClick={() => handleRate(game.id, star)}
                    />
                  ))}
                </div>
                <p className="average-rating">⭐ {avgRating} / 5</p>
              </div>

              {/* Comments */}
              <div className="community-comments">
                <h4 style={{ marginTop: "10px", color: "cyan" }}>Comments:</h4>
                {game.comments.length === 0 && <p style={{ color: "#ccc" }}>No comments yet</p>}
                {game.comments.map((comment) => (
                  <div
                    key={comment.id}
                    style={{
                      marginBottom: "6px",
                      borderBottom: "1px solid #333",
                      paddingBottom: "4px",
                    }}
                  >
                    <strong style={{ color: "#66c0f4" }}>{comment.name}: </strong>
                    <span style={{ color: "#ddd" }}>{comment.text}</span>
                    {currentUser &&
                      (currentUser.role === "admin" ||
                        currentUser.email === comment.email) && (
                        <button
                          onClick={() =>
                            handleDeleteComment(game.id, comment.id, comment.email)
                          }
                          style={{
                            marginLeft: "10px",
                            background: "transparent",
                            border: "none",
                            color: "red",
                            cursor: "pointer",
                          }}
                        >
                          <FaTrash />
                        </button>
                      )}
                  </div>
                ))}

                {/* Add new comment */}
                <div style={{ marginTop: "6px" }}>
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={commentInputs[game.id] || ""}
                    onChange={(e) =>
                      setCommentInputs((prev) => ({
                        ...prev,
                        [game.id]: e.target.value,
                      }))
                    }
                    style={{
                      width: "100%",
                      padding: "6px",
                      borderRadius: "6px",
                      border: "1px solid cyan",
                      background: "#161a1f",
                      color: "#fff",
                      fontFamily: "Orbitron, sans-serif",
                    }}
                  />
                  <button
                    onClick={() => handleAddComment(game.id)}
                    style={{
                      marginTop: "4px",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: "none",
                      cursor: "pointer",
                      background: "cyan",
                      color: "#000",
                      fontWeight: "bold",
                    }}
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Community;
