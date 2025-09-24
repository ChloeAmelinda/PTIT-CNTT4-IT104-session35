// src/components/ViewMode.tsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMode } from "../store/slice/viewModeSlide";

export default function ViewMode() {
  const mode = useSelector((state: any) => state.viewMode.mode);
  const dispatch = useDispatch();

  const data = [1, 2, 3, 4]; // demo dữ liệu

  return (
    <div style={{ textAlign: "center" }}>
      <button onClick={() => dispatch(toggleMode())}>
        {mode === "list" ? "List mode" : "Grid mode"}
      </button>

      <div
        style={{
          display: mode === "grid" ? "flex" : "block",
          justifyContent: "center",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        {data.map((num) => (
          <div
            key={num}
            style={{
              background: "tomato",
              padding: "20px",
              margin: mode === "list" ? "10px 0" : "0",
              width: mode === "list" ? "200px" : "80px",
            }}
          >
            {num}
          </div>
        ))}
      </div>
    </div>
  );
}
