import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleLanguage } from "../store/slice/languageSlice";

export default function LanguageSwitcher() {
  const lang = useSelector((state: any) => state.language.lang);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{lang === "en" ? "Hello, World!" : "Xin chào, Thế giới!"}</h1>
      <button onClick={() => dispatch(toggleLanguage())}>
        {lang === "en" ? "Switch to Vietnamese" : "Chuyển sang English"}
      </button>
    </div>
  );
}
