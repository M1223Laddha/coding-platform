import express from "express";
import userMiddleware from "../middleware/userMiddleware.js";
import { getUserProfile } from "../controllers/userAuthent.js";

const router = express.Router();
router.get("/profile/:id", getUserProfile);

export default router;
