import { configureStore } from "@reduxjs/toolkit";
import animalsReducer from "./AnimalsSlice";

export const store = configureStore({
  reducer: {
    animals: animalsReducer
  }
});