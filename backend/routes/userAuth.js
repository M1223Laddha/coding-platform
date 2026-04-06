import express from "express";
const authRouter = express.Router();

import {
  register,
  login,
  logout,
  adminRegister,
  deleteProfile,
} from "../controllers/userAuthent.js";

import userMiddleware from "../middleware/userMiddleware.js";

// -------------------- ROUTES -------------------- //

// 1️⃣ User registration
authRouter.post("/register", register);

// 2️⃣ Admin registration (frontend can call this directly)
authRouter.post("/admin/register", adminRegister);

// 3️⃣ Login (works for both users and admins)
authRouter.post("/login", login);

// 4️⃣ Logout (protected)
authRouter.post("/logout", userMiddleware, logout);

// 5️⃣ Delete profile (protected)
authRouter.delete("/delete-profile", userMiddleware, deleteProfile);

// 6️⃣ Auth check route (protected)
authRouter.get("/check", userMiddleware, (req, res) => {
  res.status(200).json({
    user: {
      firstName: req.user.firstName,
      emailId: req.user.emailId,
      _id: req.user._id,
      role: req.user.role,
    },
    message: "Valid user",
  });
});

export default authRouter;
