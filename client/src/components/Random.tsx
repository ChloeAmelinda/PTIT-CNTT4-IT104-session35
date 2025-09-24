import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { random } from "../store/slice/randomSlide";

export default function RandomList() {
  // Lấy từ state.random.numbers
  const numbers = useSelector((state: any) => state.random.numbers);
  const dispatch = useDispatch();

  return (
    <div>
        <h1>bai2 </h1>
      <button onClick={() => dispatch(random())}>
        Tạo danh sách ngẫu nhiên
      </button>

      <div>
        <h3>Danh sách số nguyên:</h3>
        <p>[
          {numbers.map((num: number, index: number) => (
            <p key={index}>{num}</p>
          ))}
        ]</p>
        
      </div>
    </div>
  );
}
