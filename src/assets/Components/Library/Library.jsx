import React from "react";
import { useSelector } from "react-redux";
import "./library.css";

const Library = () => {
  const purchasedGames = useSelector((state) => state.library.purchasedGames);

  return (
    <div className="library-page">
      <h1>My Library</h1>
      {purchasedGames.length === 0 ? (
        <p>You haven’t purchased any games yet.</p>
      ) : (
        <div className="library-grid">
          {purchasedGames.map((game) => (
            <div key={game.id} className="library-card">
              <img src={game.image} alt={game.title} />
              <h3>{game.title}</h3>
              <p>${game.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Library;
