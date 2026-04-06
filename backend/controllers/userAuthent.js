// import User from '../models/user.js'
// import bcrypt from 'bcryptjs'
// import jwt from 'jsonwebtoken'
// import redisclient from '../config/redis.js';

// export const register = async (req,res) => {

//     try {

//         const {firstName,emailId,password} = req.body;
//         // validate the data

//        if(!firstName || !emailId || !password) {

//             return res.status(400).send("All fields are required")
//         }

//         // Check if the user already exist or not

//         const userExist = await User.findOne({emailId});

//         if(userExist) {

//             return res.status(400).send("User already exists")
//         }

//         // hash the password

//         const hashedPassword = await bcrypt.hash(password,10)

//         const user = await User.create({
//             firstName,
//             emailId,
//             password:hashedPassword
//         });

//         // send the token to the user

//         const token = jwt.sign({id:user._id,emailId:emailId},process.env.JWT_SECRET,{expiresIn:60*60})

//         res.cookie('token',token,{maxAge:60*60*1000})

//         res.status(201).json({
//             success: true,
//             message: "User registered successfully",
//             token,
//             user: {
//             id: user._id,
//             firstName: user.firstName,
//             emailId: user.emailId
//         }
// });

//     } catch (error) {

//         res.status(400).send("Error"+error)
//     }
// }

// export const login = async (req,res) => {

//     try {

//         const {emailId,password} = req.body;

//         if(!emailId || !password) {
//             return res.status(400).send("All fields are required");
//         }

//         const user = await User.findOne({emailId});

//         if(!user) {
//             return res.status(401).send("User not exists");
//         }

//         // If the user exist then check the password that he has sent , is that correct or not

//         const passwordMatch = await bcrypt.compare(password,user.password);

//         if(!passwordMatch) {
//             return res.status(401).send("Invalid Email or Password");
//         }

//         // generate the token for the user

//         const token = jwt.sign({id:user._id,emailId:emailId},process.env.JWT_SECRET,{expiresIn:60*60})

//         res.cookie('token',token,{maxAge:60*60*1000})

//         res.status(200).send("Logged In successfully")

//     } catch (error) {

//         res.status(500).send("Server not running",error)
//     }
// }

// export const logout = async (req,res) => {

//     try {

//          const {token} = req.cookies;

//         // add this token in the redis

//         const payload = jwt.decode(token);

//         await redisclient.set(`token:${token}`,'Blocked')
//         await redisclient.expireAt(`token:${token}`,payload.exp);

//         res.cookie('token',null,{expires : new Date(Date.now())});

//         res.send("Logged out successfully")

//     } catch (error) {
//         res.status(503).send("Error:"+error)
//     }
// }

// export const getProfile = (req,res) => {

// }

import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import redisclient from "../config/redis.js";
import submission from "../models/submission.js";
import problem from "../models/problem.js";

// Helper function to set secure cookies
const setAuthCookie = (res, token, maxAgeMs) => {
  // Determine if we are in production to set the secure flag
  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("token", token, {
    httpOnly: true, // CRITICAL FIX: Prevents client-side JS access (XSS prevention)
    secure: isProduction, // CRITICAL FIX: Ensures cookie is only sent over HTTPS in production
    sameSite: "Lax", // Good practice for modern browsers
    maxAge: maxAgeMs,
  });
};

// Define maxAge in milliseconds for 1 hour
const ONE_HOUR_MS = 60 * 60 * 1000;
const ONE_HOUR_SEC = 60 * 60; // For JWT expiresIn

export const register = async (req, res) => {
  try {
    const { firstName, emailId, password } = req.body;

    // 1. Validate data
    if (!firstName || !emailId || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    // 2. Check if the user already exists
    const userExist = await User.findOne({ emailId });

    if (userExist) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    // 3. Hash the password
    // const hashedPassword = await bcrypt.hash(password, 10);

    req.body.password = await bcrypt.hash(password, 10);

    // everyone will be treated as user only
    req.body.role = "user";

    const user = await User.create(req.body);

    // 4. Generate the token
    // Using 'id' key for consistency with your existing code
    const token = jwt.sign(
      { id: user._id, emailId: emailId, role: "user" },
      process.env.JWT_SECRET,
      {
        expiresIn: ONE_HOUR_SEC, // expiresIn takes seconds
      }
    );

    // 5. Set the secure cookie
    setAuthCookie(res, token, ONE_HOUR_MS); // maxAge takes milliseconds

    const reply = {
      firstName: user.firstName,
      emailId: user.emailId,
      _id: user._id,
    };

    res.status(201).json({
      success: true,
      user: reply,
      message: "User registered successfully",
      // Removed token from the body for security since it's in the cookie
    });
  } catch (error) {
    console.error("Register Error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error during registration." });
  }
};

export const login = async (req, res) => {
  try {
    const { emailId, password } = req.body;

    if (!emailId || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const user = await User.findOne({ emailId });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Email or Password" });
    }

    // Check the password
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Email or Password" });
    }

    // Generate the token
    const token = jwt.sign(
      { id: user._id, emailId: emailId, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: ONE_HOUR_SEC,
      }
    );

    // Set the secure cookie
    setAuthCookie(res, token, ONE_HOUR_MS);

    const reply = {
      firstName: user.firstName,
      emailId: user.emailId,
      _id: user._id,
    };

    res
      .status(200)
      .json({ success: true, user: reply, message: "Logged In successfully" });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during login.",
    });
  }
};

export const logout = async (req, res) => {
  // NOTE: This controller is protected by userMiddleware.
  // If we reach here, the token is already guaranteed to be valid and unexpired.

  try {
    const token = req.cookies.token;

    // Use jwt.decode (safe here, as the token was just verified by middleware)
    const payload = jwt.decode(token);

    if (!payload || !payload.exp) {
      // This should not happen if middleware ran, but we handle it just in case.
      return res.status(400).json({
        success: false,
        message: "Token payload missing expiration data.",
      });
    }

    // Calculate TTL in seconds for Redis based on remaining time
    const currentTimeSeconds = Math.floor(Date.now() / 1000);
    const expirationTimeSeconds = payload.exp;
    const ttlSeconds = expirationTimeSeconds - currentTimeSeconds;

    if (ttlSeconds > 0) {
      // Add the token to the Redis blocklist with its remaining TTL
      await redisclient.set(`token:${token}`, "Blocked", { EX: ttlSeconds });
    }

    // Clear the cookie by setting an expired date
    res.clearCookie("token");

    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout Error:", error);
    // Ensure the cookie is cleared even if Redis fails
    res.clearCookie("token");
    res
      .status(500)
      .json({ success: false, message: "Server error during logout." });
  }
};

// export const adminRegister = async (req, res) => {
//   // it is the same code of register
//   // only change is req.body.role = 'admin' this time

//   try {
//     const { firstName, emailId, password } = req.body;

//     // 1. Validate data
//     if (!firstName || !emailId || !password) {
//       return res
//         .status(400)
//         .json({ success: false, message: "All fields are required" });
//     }

//     // 2. Check if the user already exists
//     const userExist = await User.findOne({ emailId });

//     if (userExist) {
//       return res
//         .status(400)
//         .json({ success: false, message: "User already exists" });
//     }

//     // 3. Hash the password
//     // const hashedPassword = await bcrypt.hash(password, 10);

//     req.body.password = await bcrypt.hash(password, 10);

//     // req.body.role ='admin'

//     const user = await User.create(req.body);

//     // 4. Generate the token
//     // Using 'id' key for consistency with your existing code
//     const token = jwt.sign(
//       { id: user._id, emailId: emailId, role: user.role },
//       process.env.JWT_SECRET,
//       {
//         expiresIn: ONE_HOUR_SEC, // expiresIn takes seconds
//       }
//     );

//     // if he gives role(admin) at the time of registering then he will be loggining as admin otherwise as user

//     // 5. Set the secure cookie
//     setAuthCookie(res, token, ONE_HOUR_MS); // maxAge takes milliseconds

//     res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       // Removed token from the body for security since it's in the cookie
//       user: {
//         id: user._id,
//         firstName: user.firstName,
//         emailId: user.emailId,
//       },
//     });
//   } catch (error) {
//     console.error("Register Error:", error);
//     res
//       .status(500)
//       .json({ success: false, message: "Server error during registration." });
//   }
// };

export const adminRegister = async (req, res) => {
  try {
    const { firstName, emailId, password } = req.body;

    // 1️⃣ Validate input
    if (!firstName || !emailId || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    // 2️⃣ Check if user already exists
    const userExist = await User.findOne({ emailId });
    if (userExist) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    // 3️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Force role to admin
    const user = await User.create({
      firstName,
      emailId,
      password: hashedPassword,
      role: "admin", // ✅ force admin
    });

    // 5️⃣ Generate JWT
    const token = jwt.sign(
      { id: user._id, emailId: user.emailId, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: ONE_HOUR_SEC }
    );

    // 6️⃣ Set secure cookie
    setAuthCookie(res, token, ONE_HOUR_MS);

    // 7️⃣ Send response
    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      user: {
        id: user._id,
        firstName: user.firstName,
        emailId: user.emailId,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Admin Register Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during admin registration.",
    });
  }
};

export const deleteProfile = async (req, res) => {
  try {
    // first find the id of the user

    const userId = req.user._id;

    // user schema se toh delete ho chuka hai data
    await User.findByIdAndDelete(userId);

    // abhi apne ko Submission mai se delete karna padega (jitne usne aaj tak code submit kiye hai unko delete karna hai)

    // user ne bahut saare code submit kiye honge so deleteMany and jaha jaha ye userId hai woh delete kardo
    await submission.deleteMany({ userId });

    res.status(200).send("Deleted Successfully");
  } catch (error) {
    res.status(500).send("Error " + error);
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // ✅ Find user and populate solved problems
    const user = await User.findById(id)
      .populate("problemSolved", "title difficulty")
      .select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Fetch recent submissions
    const recentSubmission = await submission
      .find({ userId: id })
      .populate("problemId", "title difficulty")
      .sort({ createdAt: -1 })
      .limit(10);

    // ✅ Calculate total unique problems solved
    const uniqueProblems = new Set(
      user.problemSolved.map((p) => p._id.toString())
    );
    const totalSolved = uniqueProblems.size;

    // ✅ Prepare daily activity data (if available)
    const activity = Object.fromEntries(user.dailyActivity || []);

    // ✅ Send data to frontend
    res.status(200).json({
      user,
      totalSolved,
      activity,
      recentSubmission,
    });
  } catch (error) {
    console.error("❌ Error in getUserProfile:", error);
    res.status(500).json({ message: error.message });
  }
};
