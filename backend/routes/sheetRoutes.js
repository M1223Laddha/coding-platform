import express from "express";
import {
  createSheet,
  getMySheets,
  addProblemToSheet,
  removeProblemFromSheet,
  toggleProblemStatus,
  deleteSheet,
} from "../controllers/sheetController.js";
import userMiddleware from "../middleware/userMiddleware.js";

const dsaSheetRouter = express.Router();

dsaSheetRouter.post("/", userMiddleware, createSheet);
dsaSheetRouter.get("/", userMiddleware, getMySheets);
dsaSheetRouter.post("/:sheetId/add", userMiddleware, addProblemToSheet);
dsaSheetRouter.delete(
  "/:sheetId/remove/:problemId",
  userMiddleware,
  removeProblemFromSheet,
);
dsaSheetRouter.patch(
  "/:sheetId/toggle/:problemId",
  userMiddleware,
  toggleProblemStatus,
);
dsaSheetRouter.delete("/:sheetId", userMiddleware, deleteSheet);

export default dsaSheetRouter;
