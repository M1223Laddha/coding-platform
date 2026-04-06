import mongoose, { Schema } from "mongoose";

// code , language , Time kitna laga run hone mai , memory kitne lagi , status (accepted,pending,compilation error,wrong answer) , CodeRunOnHowMuchTestCases (Testcases)  , Submitted When , apan User ka ref lenge kyu ki ye code kisne submit kiya hai woh bhi , problem_id (konse wale problem ke liye solution de rahe ho aaap)

const submissionSchema = mongoose.Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    problemId: {
      type: Schema.Types.ObjectId,
      ref: "problem",
      required: true,
    },

    code: {
      type: String,
      required: true,
    },

    language: {
      type: String,
      required: true,
      enum: ["javascript", "python", "cpp", "c", "java", "typescript"],
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "wrong", "error"],
      default: "pending",
    },

    runtime: {
      type: Number, // miliseconds,
      default: 0,
    },

    memory: {
      type: Number, // KB
      default: 0,
    },

    errorMessage: {
      type: String,
      default: "",
    },

    testCasesPassed: {
      type: Number,
      default: 0,
    },

    testCasesTotal: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// compound index
submissionSchema.index({ userId: 1, problemId: 1 });

export default mongoose.model("submission", submissionSchema);
