import { createSlice } from "@reduxjs/toolkit";

// 🔹 Загружаем игры из localStorage при старте
const savedGames = JSON.parse(localStorage.getItem("library")) || [];

const initialState = {
  purchasedGames: savedGames,
  message: "",
};

const librarySlice = createSlice({
  name: "library",
  initialState,
  reducers: {
    purchaseGame: (state, action) => {
      const game = action.payload;
      const exists = state.purchasedGames.find((g) => g.id === game.id);

      if (exists) {
        state.message = "⚠️ The game has already been purchased.";
      } else {
        state.purchasedGames.push(game);
        // 💾 сохраняем обновлённую библиотеку в localStorage
        localStorage.setItem("library", JSON.stringify(state.purchasedGames));
        state.message = "✅ Game purchased successfully!";
      }
    },

    clearMessage: (state) => {
      state.message = "";
    },

    // 🧹 для отладки — можно очистить библиотеку
    clearLibrary: (state) => {
      state.purchasedGames = [];
      localStorage.removeItem("library");
    },
  },
});

export const { purchaseGame, clearMessage, clearLibrary } = librarySlice.actions;
export default librarySlice.reducer;
