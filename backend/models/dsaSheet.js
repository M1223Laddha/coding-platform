import mongoose from "mongoose";

// for every sheet we are storing => who created that sheet , title of the shhet , description of the sheet , problems in that sheet

const sheetProblemSchema = new mongoose.Schema(
  {
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "problem",
      required: true,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    addedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const dsaSheetSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    problems: [sheetProblemSchema],
  },
  { timestamps: true },
);

export default mongoose.model("DsaSheet", dsaSheetSchema);
