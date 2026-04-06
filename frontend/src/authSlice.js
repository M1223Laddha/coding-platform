// // authSlice.js
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axiosClient from "./utils/axiosClient";
// import axios from "axios";
// // Axios default config
// axios.defaults.baseURL = "http://localhost:3000";
// axios.defaults.withCredentials = true; // ✅ important to send cookies

// // -------------------- REGISTER --------------------
// export const registerUser = createAsyncThunk(
//   "auth/registerUser",
//   async (userData, { rejectWithValue }) => {
//     try {
//       console.log("🚀 Sending registration data:", userData);

//       const response = await axiosClient.post("/user/register", userData, {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });

//       console.log("✅ Registration response:", response.data);
//       return response.data.user;
//     } catch (error) {
//       console.error(
//         "❌ Registration error:",
//         error.response?.data || error.message
//       );
//       return rejectWithValue(
//         error.response?.data?.message || "Something went wrong"
//       );
//     }
//   }
// );

// // -------------------- LOGIN --------------------
// export const loginUser = createAsyncThunk(
//   "auth/loginUser",
//   async (credentials, { rejectWithValue }) => {
//     try {
//       console.log("🚀 Sending login data:", credentials);

//       const response = await axiosClient.post("/user/login", credentials, {
//         headers: { "Content-Type": "application/json" },
//       });

//       console.log("✅ Login response:", response.data);
//       return response.data.user;
//     } catch (error) {
//       console.error("❌ Login error:", error.response?.data || error.message);
//       return rejectWithValue(
//         error.response?.data?.message || "Something went wrong"
//       );
//     }
//   }
// );

// // -------------------- CHECK AUTH (optional) --------------------
// export const checkAuth = createAsyncThunk(
//   "auth/checkAuth",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await axiosClient.get("/user/check");
//       console.log("✅ Auth check response:", response.data);
//       return response.data.user;
//     } catch (error) {
//       console.error(
//         "❌ Auth check error:",
//         error.response?.data || error.message
//       );
//       return rejectWithValue(
//         error.response?.data?.message || "Not authenticated"
//       );
//     }
//   }
// );

// // -------------------- LOGOUT --------------------
// export const logoutUser = createAsyncThunk(
//   "auth/logoutUser",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await axiosClient.post("/user/logout");
//       console.log("✅ Logout response:", response.data);
//       return response.data.message;
//     } catch (error) {
//       console.error("❌ Logout error:", error.response?.data || error.message);
//       return rejectWithValue(
//         error.response?.data?.message || "Something went wrong"
//       );
//     }
//   }
// );

// // -------------------- SLICE --------------------
// const initialState = {
//   user: null,
//   isAuthenticated: false,
//   loading: false,
//   error: null,
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     clearError: (state) => {
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // REGISTER
//       .addCase(registerUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//         state.isAuthenticated = true;
//         console.log("🎉 User stored in state:", state.user);
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//         console.log("⚠️ Error stored in state:", state.error);
//       })

//       // LOGIN
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//         state.isAuthenticated = true;
//         console.log("🎉 User logged in:", state.user);
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//         console.log("⚠️ Login error stored in state:", state.error);
//       })

//       // CHECK AUTH
//       .addCase(checkAuth.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(checkAuth.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//         state.isAuthenticated = true;
//       })
//       .addCase(checkAuth.rejected, (state, action) => {
//         state.loading = false;
//         state.user = null;
//         state.isAuthenticated = false;
//         state.error = action.payload;
//       })

//       // LOGOUT
//       .addCase(logoutUser.fulfilled, (state) => {
//         state.user = null;
//         state.isAuthenticated = false;
//         state.error = null;
//         console.log("👋 User logged out");
//       })
//       .addCase(logoutUser.rejected, (state, action) => {
//         state.error = action.payload;
//       });
//   },
// });

// // -------------------- SLICE --------------------
// const initialState = {
//   user: null,
//   isAuthenticated: false,
//   loading: false,
//   error: null,
//   theme: "light", // ✅ added
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     clearError: (state) => {
//       state.error = null;
//     },
//     setTheme: (state, action) => {      // ✅ added
//       state.theme = action.payload;
//     },
//   },
//   ...
// });
// export const { clearError } = authSlice.actions;
// export default authSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "./utils/axiosClient";
import axios from "axios";

// Axios default config
axios.defaults.baseURL = "http://localhost:3000";
axios.defaults.withCredentials = true; // ✅ important to send cookies

// -------------------- REGISTER --------------------
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      console.log("🚀 Sending registration data:", userData);
      const response = await axiosClient.post("/user/register", userData, {
        headers: { "Content-Type": "application/json" },
      });
      console.log("✅ Registration response:", response.data);
      return response.data.user;
    } catch (error) {
      console.error(
        "❌ Registration error:",
        error.response?.data || error.message
      );
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong"
      );
    }
  }
);

// -------------------- LOGIN --------------------
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      console.log("🚀 Sending login data:", credentials);
      const response = await axiosClient.post("/user/login", credentials, {
        headers: { "Content-Type": "application/json" },
      });
      console.log("✅ Login response:", response.data);
      return response.data.user;
    } catch (error) {
      console.error("❌ Login error:", error.response?.data || error.message);
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong"
      );
    }
  }
);

// -------------------- CHECK AUTH --------------------
export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get("/user/check");
      console.log("✅ Auth check response:", response.data);
      return response.data.user;
    } catch (error) {
      console.error(
        "❌ Auth check error:",
        error.response?.data || error.message
      );
      return rejectWithValue(
        error.response?.data?.message || "Not authenticated"
      );
    }
  }
);

// -------------------- LOGOUT --------------------
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post("/user/logout");
      console.log("✅ Logout response:", response.data);
      return response.data.message;
    } catch (error) {
      console.error("❌ Logout error:", error.response?.data || error.message);
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong"
      );
    }
  }
);

// -------------------- INITIAL STATE --------------------
const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  theme: "light", // ✅ added theme
};

// -------------------- SLICE --------------------
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        console.log("🎉 User stored in state:", state.user);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log("⚠️ Error stored in state:", state.error);
      })

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        console.log("🎉 User logged in:", state.user);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log("⚠️ Login error stored in state:", state.error);
      })

      // CHECK AUTH
      .addCase(checkAuth.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload;
      })

      // LOGOUT
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
        console.log("👋 User logged out");
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearError, setTheme } = authSlice.actions;
export default authSlice.reducer;
