import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slice/counterSlide";
import randomSlice from "./slice/randomSlide";
import themeReducer from "./slice/themeSlice";
import viewModeReducer from "./slice/viewModeSlide";
import menuReducer from "./slice/menuSlice";
import languageReducer from "./slice/languageSlice";
import favoritesReducer from "./slice/favouriteSlice";
import { authReducer } from "./slice/authSlice";
export const store = configureStore({
  reducer: {
    count: counterReducer,
    random: randomSlice,
    theme: themeReducer,
    viewMode: viewModeReducer,
    menu: menuReducer,
    language: languageReducer,
    favorites: favoritesReducer,
    auth: authReducer, // 👈 đổi từ "view" → "viewMode"
  },
});
