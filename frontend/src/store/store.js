import { configureStore } from "@reduxjs/toolkit";
import authReduer from "../authSlice";
import codeReducer from "../codeSlice";
import userReducer from "../userSlice";

export const store = configureStore({
  reducer: {
    auth: authReduer,
    code: codeReducer,
    user: userReducer,
  },
});
