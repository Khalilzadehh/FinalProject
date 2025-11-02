import React from "react";
import { useDispatch } from "react-redux";
import { addGameToLibrary } from "../../redux/librarySlice";

const GameCard = ({ game }) => {
  const dispatch = useDispatch();

  const handlePurchase = () => {
    dispatch(addGameToLibrary(game));
  };

  return (
    <div className="game-card">
      <img src={game.image} alt={game.title} />
      <h3>{game.title}</h3>
      <button onClick={handlePurchase}>Buy Game</button>
    </div>
  );
};

export default GameCard;
