import mongoose, { Schema } from "mongoose";

const problemSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  difficulty: {
    type: String,
    enum: ["easy", "medium", "hard"],
    required: true,
  },

  tags: {
    type: String,
    enum: ["array", "LinkedList", "graph", "dp"],
    required: true,
  },

  visibleTestCases: [
    {
      input: {
        type: String,
        required: true,
      },
      output: {
        type: String,
        required: true,
      },

      explanation: {
        type: String,
        required: true,
      },
    },
  ],

  hiddenTestCases: [
    {
      input: {
        type: String,
        required: true,
      },
      output: {
        type: String,
        required: true,
      },
    },
  ],

  startCode: [
    {
      language: {
        type: String,
        required: true,
      },
      initialCode: {
        type: String,
        required: true,
      },
    },
  ],

  // if the user is unable to solve the problem then we can give the solution to it like this , and if the user provides it's own testcases so inorder to run that testcases we have to have the code then only we can run the test-cases on that
  referenceSolution: [
    {
      language: {
        type: String,
        required: true,
      },

      completeCode: {
        type: String,
        required: true,
      },
    },
  ],

  // Who creates the problem
  problemCreator: {
    type: Schema.Types.ObjectId, // we are referring other Schema's Id
    ref: "User", // which schema
    required: true,
  },
});

export default mongoose.model("problem", problemSchema);

// when we click on the run btn in leetcode then we only have to run the code on visibile test cases only and when we click on submit btn then we have to run the code on hiddenTestCases

// const problemSchema = mongoose.Schema({
//   title: { type: String, required: true },

//   description: { type: String, required: true },

//   difficulty: {
//     type: String,
//     enum: ["Easy", "Medium", "Hard"], // ✅ matches frontend
//     required: true,
//   },

//   tags: {
//     type: String, // ✅ allow single user-entered tag like "Easy"
//     required: true,
//   },

//   visibleTestCases: [
//     {
//       input: { type: String, required: true },
//       output: { type: String, required: true },
//       explanation: { type: String, required: true },
//     },
//   ],

//   hiddenTestCases: [
//     {
//       input: { type: String, required: true },
//       output: { type: String, required: true },
//     },
//   ],

//   startCode: [
//     {
//       language: { type: String, required: true },
//       initialCode: { type: String, required: true },
//     },
//   ],

//   referenceSolution: [
//     {
//       language: { type: String, required: true },
//       completeCode: { type: String, required: true },
//     },
//   ],

//   problemCreator: {
//     type: Schema.Types.ObjectId,
//     ref: "User",
//     required: true,
//   },
// });

// export default mongoose.model("problem", problemSchema);
