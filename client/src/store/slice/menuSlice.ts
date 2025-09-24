import { createSlice } from "@reduxjs/toolkit";

export type MenuState = {
  collapsed: boolean; // true = thu gọn, false = đầy đủ
};

const initialState: MenuState = {
  collapsed: false,
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    toggleMenu: (state) => {
      state.collapsed = !state.collapsed;
    },
  },
});

export const { toggleMenu } = menuSlice.actions;
export default menuSlice.reducer;
