import express from "express";
import * as tagController from "../controllers/tagController.js";

const router = express.Router();

router.get("/", tagController.getAllTags);
router.post("/", tagController.createTag);
router.put("/:id", tagController.updateTag);
router.delete("/:id", tagController.deleteTag);
router.get("/:id/tasks", tagController.getTasksByTagId);

export default router;
