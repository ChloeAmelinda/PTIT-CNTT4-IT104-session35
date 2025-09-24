// src/components/Theme.tsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode } from "../store/slice/themeSlice";

export default function DarkMode() {
  const dark = useSelector((state: any) => state.theme.dark); // ✅ dùng state.theme.dark
  const dispatch = useDispatch();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        backgroundColor: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#000",
      }}
    >
      <h1>{dark ? "🌙 Dark Mode" : "☀️ Light Mode"}</h1>
      <button onClick={() => dispatch(toggleDarkMode())}>Chuyển chế độ</button>
    </div>
  );
}
