import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "../store/slice/counterSlide";

export default function Counter() {
  // do store chỉ có 1 reducer, state chính là { value: number }
  const result = useSelector((state: any) => state.value);
  const dispatch = useDispatch();

  return (
    <div>
        <h1>Bai 1</h1>
      <p>Giá trị count: {result}</p>
      <button onClick={() => dispatch(increment())}>increase</button>
      <button onClick={() => dispatch(decrement())}>decrease</button>
      <button onClick={() => dispatch(reset())}>reset</button>
    </div>
  );
}
