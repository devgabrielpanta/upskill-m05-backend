import express from "express";
import * as tagController from "../controllers/tag.controller.js";

const router = express.Router();

router.get("/", tagController.getAllTags);
router.post("/", tagController.createTag);
router.put("/:tagId", tagController.updateTag);
router.delete("/:tagId", tagController.deleteTag);
router.get("/:tagId/tasks", tagController.getTasksByTagId);

export default router;
