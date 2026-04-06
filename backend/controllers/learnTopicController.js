import LearnTopic from "../models/LearnTopic.js";
import generateSlug from "../utils/generateSlug.js";

/* =========================
   PUBLIC CONTROLLERS
========================= */

// GET all published topics (Public)
export const getPublishedTopics = async (req, res) => {
  try {
    const topics = await LearnTopic.find({ isPublished: true })
      .sort({ order: 1, createdAt: -1 })
      .select("-__v");

    res.json(topics);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch topics" });
  }
};

// GET single topic by slug (Public)
export const getTopicBySlug = async (req, res) => {
  try {
    const topic = await LearnTopic.findOne({
      slug: req.params.slug,
      isPublished: true,
    });

    if (!topic) {
      return res.status(404).json({ error: "Topic not found" });
    }

    res.json(topic);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch topic" });
  }
};

/* =========================
   ADMIN CONTROLLERS
========================= */

// GET all topics (Admin)
export const getAllTopicsAdmin = async (req, res) => {
  try {
    const topics = await LearnTopic.find()
      .sort({ order: 1, createdAt: -1 })
      .select("-__v");

    res.json(topics);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch topics" });
  }
};

// CREATE topic (Admin)
export const createTopic = async (req, res) => {
  try {
    const slug = generateSlug(req.body.title);

    const existing = await LearnTopic.findOne({ slug });
    if (existing) {
      return res.status(400).json({ error: "Topic already exists" });
    }

    const newTopic = new LearnTopic({
      ...req.body,
      slug,
      createdBy: req.user?.id || "admin",
    });

    await newTopic.save();

    res.status(201).json(newTopic);
  } catch (error) {
    res.status(500).json({ error: "Failed to create topic" });
  }
};

// UPDATE topic (Admin)
export const updateTopic = async (req, res) => {
  try {
    if (req.body.title) {
      req.body.slug = generateSlug(req.body.title);
    }

    const updatedTopic = await LearnTopic.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!updatedTopic) {
      return res.status(404).json({ error: "Topic not found" });
    }

    res.json(updatedTopic);
  } catch (error) {
    res.status(500).json({ error: "Failed to update topic" });
  }
};

// DELETE topic (Admin)
export const deleteTopic = async (req, res) => {
  try {
    const deletedTopic = await LearnTopic.findByIdAndDelete(req.params.id);

    if (!deletedTopic) {
      return res.status(404).json({ error: "Topic not found" });
    }

    res.json({ message: "Topic deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete topic" });
  }
};

export const getTopicById = async (req, res) => {
  try {
    const topic = await LearnTopic.findById(req.params.id);

    if (!topic) {
      return res.status(404).json({ error: "Topic not found" });
    }

    res.json(topic);
  } catch (error) {
    console.error("Error fetching topic by ID:", error);
    res.status(500).json({ error: "Failed to fetch topic" });
  }
};
