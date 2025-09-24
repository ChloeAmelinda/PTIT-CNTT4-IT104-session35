// src/store/slice/themeSlice.ts
import { createSlice } from "@reduxjs/toolkit";

export type ThemeState = {
  dark: boolean;
};

const initialState: ThemeState = {
  dark: false, // mặc định sáng
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.dark = !state.dark;
    },
  },
});

export const { toggleDarkMode } = themeSlice.actions;
export default themeSlice.reducer;
