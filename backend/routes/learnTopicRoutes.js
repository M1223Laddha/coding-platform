import express from "express";
import {
  getPublishedTopics,
  getTopicBySlug,
  getAllTopicsAdmin,
  createTopic,
  updateTopic,
  deleteTopic,
  getTopicById,
} from "../controllers/learnTopicController.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

/* =========================
   PUBLIC ROUTES
========================= */

// GET all published topics
router.get("/learn-topics", getPublishedTopics);

// GET single published topic
router.get("/learn-topics/:slug", getTopicBySlug);

/* =========================
   ADMIN ROUTES
========================= */

// GET all topics (including unpublished)
router.get("/admin/learn-topics", adminMiddleware, getAllTopicsAdmin);

// CREATE topic
router.post("/learn-topics", adminMiddleware, createTopic);

// UPDATE topic
router.put("/learn-topics/:id", adminMiddleware, updateTopic);

// DELETE topic
router.delete("/learn-topics/:id", adminMiddleware, deleteTopic);

// get single topic by id
router.get("/learn-topics/by-id/:id", getTopicById);

router.get("/learn-topics/:slug", getTopicBySlug);

export default router;
