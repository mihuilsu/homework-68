import Note from "../models/Note.js";

// GET /api/notes
export const getAllNotes = async (req, res) => {
  const { search, tag, pinned } = req.query;
  const filter = {};

  if (search) filter.$text = { $search: search };
  if (tag) filter.tags = tag;
  if (pinned !== undefined) filter.pinned = pinned === "true";

  const notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1 });
  res.json({ success: true, count: notes.length, data: notes });
};

// GET /api/notes/:id
export const getNoteById = async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ success: false, message: "Note not found" });
  res.json({ success: true, data: note });
};

// POST /api/notes
export const createNote = async (req, res) => {
  const note = await Note.create(req.body);
  res.status(201).json({ success: true, data: note });
};

// PUT /api/notes/:id
export const updateNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!note) return res.status(404).json({ success: false, message: "Note not found" });
  res.json({ success: true, data: note });
};

// DELETE /api/notes/:id
export const deleteNote = async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) return res.status(404).json({ success: false, message: "Note not found" });
  res.json({ success: true, message: "Note deleted successfully" });
};
