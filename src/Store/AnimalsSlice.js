import { createSlice } from "@reduxjs/toolkit";
import { animalsData } from "../Data/animalsData";

const loadFromLocalStorage = () => {
  const data = localStorage.getItem("animals");
  return data ? JSON.parse(data) : animalsData;
};

const saveToLocalStorage = (state) => {
  localStorage.setItem("animals", JSON.stringify(state));
};

const animalSlice = createSlice({
  name: "animals",
  initialState: loadFromLocalStorage(),
  reducers: {
    addAnimal: (state, action) => {
      state.push({ id: Date.now(), ...action.payload });
      saveToLocalStorage(state);
    },

    deleteAnimal: (state, action) => {
      const newState = state.filter((a) => a.id !== action.payload);
      saveToLocalStorage(newState);
      return newState;
    },

    editAnimal: (state, action) => {
      const index = state.findIndex((a) => a.id === action.payload.id);
      state[index] = action.payload;
      saveToLocalStorage(state);
    },
  },
});

export const { addAnimal, deleteAnimal, editAnimal } = animalSlice.actions;
export default animalSlice.reducer;
