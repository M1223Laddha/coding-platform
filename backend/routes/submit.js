import express from "express";
import userMiddleware from "../middleware/userMiddleware.js";
import { runCode, submitCode } from "../controllers/userSubmission.js";

const submitRouter = express.Router();

// when we are not logged-in and we are trying to submit the problem then leetcode asks us to log-in first
submitRouter.post("/submit/:id", userMiddleware, submitCode);
submitRouter.post("/run/:id", userMiddleware, runCode);

export default submitRouter;
