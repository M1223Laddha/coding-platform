// src/redux/codeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  code: localStorage.getItem("savedCode") || "",
  language: localStorage.getItem("savedLanguage") || "javascript",
};

const codeSlice = createSlice({
  name: "code",
  initialState,
  reducers: {
    setCode: (state, action) => {
      state.code = action.payload;
      localStorage.setItem("savedCode", action.payload);
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
      localStorage.setItem("savedLanguage", action.payload);
    },
    loadCodeFromLocalStorage: (state) => {
      const savedCode = localStorage.getItem("savedCode");
      if (savedCode) state.code = savedCode;
    },
  },
});

export const { setCode, setLanguage, loadCodeFromLocalStorage } =
  codeSlice.actions;

export default codeSlice.reducer;
