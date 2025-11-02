import { configureStore } from "@reduxjs/toolkit";
import basketReducer from "./basketSlice";
import libraryReducer from "./librarySlice";

export const store = configureStore({
  reducer: {
    basket: basketReducer,
    library: libraryReducer,
  },
});
