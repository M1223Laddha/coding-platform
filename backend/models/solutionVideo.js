import mongoose, { Schema } from "mongoose";

const videoSchema = mongoose.Schema(
  {
    problemId: {
      // konse problem ka solution hai
      type: Schema.Types.ObjectId,
      ref: "problem",
      required: true,
    },

    userId: {
      // kiss user ne ye video upload kiya hai
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    cloudinaryPublicId: {
      // each video will have there own publicID(unique)
      type: String,
      required: true,
    },

    secureUrl: {
      type: String,
      required: true,
    },

    thumbnailUrl: {
      type: String,
    },

    duration: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("solutionVideo", videoSchema);
