import jwt from "jsonwebtoken";
import user from "../models/user.js";
import redisclient from "../config/redis.js";

const userMiddleware = async (req, res, next) => {
  const token = req.cookies.token;

  try {
    if (!token) {
      res.clearCookie("token");
      return res.status(401).json({
        success: false,
        message: "Authentication failed: No token provided.",
      });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    console.log("JWT Payload:", payload); // 🔹 log for debugging

    const userId =
      payload._id ?? payload.id ?? payload.userId ?? payload.user?.id;

    if (!userId) {
      throw new Error("Invalid token payload: User ID missing.");
    }

    const result = await user.findById(userId);
    if (!result) {
      throw new Error("User associated with token no longer exists.");
    }

    const isBlocked = Boolean(await redisclient.exists(`token:${token}`));
    if (isBlocked) {
      throw new Error("Token has been invalidated (logged out).");
    }

    req.user = result;
    next();
  } catch (error) {
    console.error("--- START AUTH ERROR LOG ---");
    console.error("Error Type:", error.name);
    console.error("Error Message:", error.message);
    console.error("--- END AUTH ERROR LOG ---");

    res.clearCookie("token");
    res.status(401).json({
      success: false,
      message: `Authentication failed: ${error.message}`,
    });
  }
};

export default userMiddleware;
