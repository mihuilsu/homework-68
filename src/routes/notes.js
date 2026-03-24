import { Router } from "express";
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "../controllers/notesController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.route("/").get(asyncHandler(getAllNotes)).post(asyncHandler(createNote));
router
  .route("/:id")
  .get(asyncHandler(getNoteById))
  .put(asyncHandler(updateNote))
  .delete(asyncHandler(deleteNote));

export default router;
