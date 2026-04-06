import mongoose, { Schema } from "mongoose";

const UserSchema = mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 20,
    },

    lastName: {
      type: String,
      minLength: 3,
      maxLength: 20,
    },

    emailId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      immutable: true,
    },

    age: {
      type: Number,
      min: 6,
      max: 80,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // number of problems solved by the user  , apan har ek problem ki id save karrahe hai
    problemSolved: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "problem",
        },
      ],

      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    // user.js
    dailyActivity: {
      type: Map,
      of: Number, // e.g., { "2025-11-05": 2 }
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("user", UserSchema);
