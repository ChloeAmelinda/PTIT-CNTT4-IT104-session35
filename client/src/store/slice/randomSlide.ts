import { createSlice } from "@reduxjs/toolkit";

export type RandomState = {
  numbers: number[];
};

const initialState: RandomState = {
  numbers: [],
};

const randomSlice = createSlice({
  name: "random",
  initialState,
  reducers: {
    random:(state)=>{
        const newNumbers = Array.from({ length: 5 }, () =>
        Math.floor(Math.random() * 100) + 1
      );
      state.numbers = newNumbers;
    }
  },
});

export const { random } = randomSlice.actions;
export default randomSlice.reducer;
