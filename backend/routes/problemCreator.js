import express from "express";
import adminMiddleware from "../middleware/adminMiddleware.js";
import {
  createProblem,
  updateproblem,
  getProblemById,
  getAllProblems,
  deleteProblem,
  solvedAllProblemByUser,
  submittedProblem,
} from "../controllers/userProblem.js";
import userMiddleware from "../middleware/userMiddleware.js";

const problemRouter = express.Router();

// Create the problem
// Fetch the problem
// Delete the problem
// Update the problem

problemRouter.post("/create", adminMiddleware, createProblem);
problemRouter.put("/update/:id", adminMiddleware, updateproblem);
problemRouter.delete("/delete/:id", adminMiddleware, deleteProblem);
// the above routes required 'admin' access only to perform the specific taks , so we will use a middleware for this adminMiddleware

// the below taks are for all the users so for that we can use userMiddleWare for that
problemRouter.get("/problemByID/:id", userMiddleware, getProblemById); // Fetching a specific problem.
problemRouter.get("/getAllProblems", userMiddleware, getAllProblems); // Fetching all the problems
problemRouter.get(
  "/problemSolvedByUser",
  userMiddleware,
  solvedAllProblemByUser
); // all the problems that have been solved by the user till now

// for one problem how many code and what codes we have uploaded
// so apan userId and problemId denge ke => iss userId ne iss problemId ke liye kitne solutions diye hai
// if we only ssend the userId then => it will fetch all the solutions of the user
// so we will use combination of userId and problemId
// so we will create compund index that will help us to find the info in less time
problemRouter.get("/submittedProblem/:pid", userMiddleware, submittedProblem);

export default problemRouter;
