// import jwt from 'jsonwebtoken';
// // Standard practice is to capitalize model names, ensuring 'user.js' exports 'user'
// import user from '../models/user.js';
// import redisclient from '../config/redis.js';
// // Removed 'import redis from 'redis'' as it was redundant.

// const adminMiddleware = async (req, res, next) => {

//     // 1. Get token from cookies
//     const token = req.cookies.token;

//     try {
//         // Handle case where token is missing (clearer error message)
//         if (!token) {
//             res.clearCookie('token');
//             return res.status(401).json({
//                 success: false,
//                 message: "Authentication failed: No token provided."
//             });
//         }

//         // 2. Verify the token by passing the token and the secret
//         const payload = jwt.verify(token, process.env.JWT_SECRET);

//         // 3. FIX: Extract user ID from the payload.
//         // The previous error indicated the '_id' key was missing in the payload.
//         // We check for common keys used to store the MongoDB ID: '_id', 'id', or 'userId'.
//         // const userId = payload._id || payload.id || payload.userId;

//         const {_id} = payload;

//         if (!_id) {
//             // Replaced old check: `if (!_id)` and updated error message for clarity
//             throw new Error("Invalid token payload: User ID missing or stored under unexpected key.");
//         }

//         // 4. Check if the user exists in the database
//         // Use the extracted userId for lookup
//         const result = await user.findById(_id);

//         if(payload.role != 'admin') {
//             throw new Error("Invalid token")
//         }

//         if (!result) {
//             throw new Error("User associated with token no longer exists.");
//         }

//         // 5. Check if the token is present in the Redis blocklist (for logout/revoked tokens)
//         const isBlocked = await redisclient.exists(`token:${token}`);

//         if (isBlocked) {
//             // If blocklisted, throw a specific message
//             throw new Error("Token has been invalidated (logged out).");
//         }

//         // 6. Attach user data to request and proceed
//         req.result = result;

//         next();

//     } catch (error) {

//         // <<< DEBUGGING STEP: Log the actual error object >>>
//         console.error('--- START AUTH ERROR LOG ---');
//         console.error('Error Type:', error.name);
//         console.error('Error Message:', error.message);
//         console.error('--- END AUTH ERROR LOG ---');

//         // Always clear the potentially bad or expired token cookie on failure
//         res.clearCookie('token');

//         // Send a consistent error response
//         res.status(401).json({
//             success: false,
//             message: `Authentication failed: ${error.message}`
//         });
//     }
// }

// export default adminMiddleware;

// import jwt from 'jsonwebtoken';
// import User from '../models/user.js';
// import redisclient from '../config/redis.js';

// const adminMiddleware = async (req, res, next) => {
//     const token = req.cookies.token;

//     try {
//         if (!token) {
//             res.clearCookie('token');
//             return res.status(401).json({
//                 success: false,
//                 message: "Authentication failed: No token provided."
//             });
//         }

//         const payload = jwt.verify(token, process.env.JWT_SECRET);

//         // Extract userId safely
//         const { id } = payload ;

//         if (!id) {
//             throw new Error("Invalid token payload: User ID missing or stored under unexpected key.");
//         }

//         const user = await User.findById(id);

//         if (!user) {
//             throw new Error("User associated with token no longer exists.");
//         }

//         if (payload.role !== 'admin') {
//             throw new Error("Access denied: Admins only");
//         }

//         // Check Redis blocklist
//         const isBlocked = await redisclient.exists(`token:${token}`);
//         if (isBlocked) {
//             throw new Error("Token has been invalidated (logged out).");
//         }

//        req.user = user;
//         next();

//     } catch (error) {
//         console.error('--- AUTH ERROR ---', error);
//         res.clearCookie('token');
//         res.status(401).json({
//             success: false,
//             message: `Authentication failed: ${error.message}`
//         });
//     }
// };

// export default adminMiddleware;

import jwt from "jsonwebtoken";
import User from "../models/user.js";
import redisclient from "../config/redis.js";

const adminMiddleware = async (req, res, next) => {
  const token = req.cookies.token;
  console.log("🧠 Token received:", token);

  try {
    if (!token) {
      console.log("❌ No token found");
      res.clearCookie("token");
      return res.status(401).json({
        success: false,
        message: "Authentication failed: No token provided.",
      });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    console.log("🔍 JWT payload:", payload);

    // Correct: payload.id is already the user ID
    // const userId = payload.id;

    // if (!userId) {
    //   throw new Error(
    //     "Invalid token payload: User ID missing or stored under unexpected key."
    //   );
    // }

    const user = await User.findById(payload.id);
    console.log("👤 User from DB:", user?.firstName, "| Role:", user?.role);

    if (!user) {
      throw new Error("User associated with token no longer exists.");
    }

    if (payload.role !== "admin") {
      console.log("🚫 Token role is not admin:", payload.role);
      throw new Error("Access denied: Admins only");
    }

    // Check Redis blocklist
    const isBlocked = await redisclient.exists(`token:${token}`);
    if (isBlocked) {
      throw new Error("Token has been invalidated (logged out).");
    }

    req.user = user; // attach user to request
    console.log("✅ Admin access granted for:", user.firstName);
    next();
  } catch (error) {
    console.error("--- AUTH ERROR ---", error);
    res.clearCookie("token");
    res.status(401).json({
      success: false,
      message: `Authentication failed: ${error.message}`,
    });
  }
};

export default adminMiddleware;
