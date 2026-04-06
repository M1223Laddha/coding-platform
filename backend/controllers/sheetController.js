import DsaSheet from "../models/dsaSheet.js";

export const createSheet = async (req, res) => {
  try {
    const { title, description } = req.body;

    const sheet = await DsaSheet.create({
      title,
      description,
      userId: req.user._id,
    });

    res.status(201).json(sheet);
  } catch (error) {
    res.status(500).json({ message: "Failed to create sheet" });
  }
};

export const getMySheets = async (req, res) => {
  try {
    const sheets = await DsaSheet.find({ userId: req.user._id })
      .populate("problems.problemId")
      .sort({ createdAt: -1 });

    res.json(sheets);
  } catch (error) {
    console.error("GET SHEETS ERROR:", error); // 👈 ADD THIS
    res.status(500).json({ message: "Failed to fetch sheets" });
  }
};

export const addProblemToSheet = async (req, res) => {
  try {
    const { problemId } = req.body;
    const sheet = await DsaSheet.findById(req.params.sheetId);

    if (!sheet) return res.status(404).json({ message: "Sheet not found" });

    if (sheet.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const exists = sheet.problems.find(
      (p) => p.problemId.toString() === problemId,
    );

    if (exists) {
      return res.status(400).json({ message: "Problem already added" });
    }

    sheet.problems.push({ problemId });

    await sheet.save();

    res.json(sheet);
  } catch (error) {
    res.status(500).json({ message: "Failed to add problem" });
  }
};

export const removeProblemFromSheet = async (req, res) => {
  try {
    const { problemId } = req.params;

    const sheet = await DsaSheet.findById(req.params.sheetId);

    sheet.problems = sheet.problems.filter(
      (p) => p.problemId.toString() !== problemId,
    );

    await sheet.save();

    res.json(sheet);
  } catch (error) {
    res.status(500).json({ message: "Failed to remove problem" });
  }
};

export const toggleProblemStatus = async (req, res) => {
  try {
    const { problemId } = req.params;

    const sheet = await DsaSheet.findById(req.params.sheetId);

    const problem = sheet.problems.find(
      (p) => p.problemId.toString() === problemId,
    );

    if (!problem) {
      return res.status(404).json({ message: "Problem not found in sheet" });
    }

    problem.isCompleted = !problem.isCompleted;

    await sheet.save();

    res.json(sheet);
  } catch (error) {
    res.status(500).json({ message: "Failed to update status" });
  }
};

export const deleteSheet = async (req, res) => {
  try {
    await DsaSheet.deleteOne({
      _id: req.params.sheetId,
      userId: req.user._id,
    });

    res.json({ message: "Sheet deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete sheet" });
  }
};
