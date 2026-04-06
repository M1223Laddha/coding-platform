import mongoose from "mongoose";

const PatternSchema = new mongoose.Schema({
  name: String,
  description: String,
  practiceProblems: [String],
});

const MistakeSchema = new mongoose.Schema({
  title: String,
  wrongApproach: String,
  correctApproach: String,
  explanation: String,
});

const CodeSchema = new mongoose.Schema({
  language: {
    type: String,
    enum: ["javascript", "python", "java", "cpp"],
  },
  code: String,
  complexityNote: String,
});

const LearnTopicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },

    category: {
      type: String,
      enum: ["Algorithm", "Data Structure"],
      required: true,
    },

    subtitle: String,
    estimatedReadTime: Number,

    theory: {
      what: String,
      when: [String],
      how: String,
      timeComplexity: String,
      spaceComplexity: String,
    },

    patterns: [PatternSchema],
    commonMistakes: [MistakeSchema],
    tips: [String],
    codeImplementations: [CodeSchema],

    isPublished: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    createdBy: String,
  },
  { timestamps: true },
);

export default mongoose.model("LearnTopic", LearnTopicSchema);
