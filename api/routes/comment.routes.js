import express from "express";
import * as commentController from "../controllers/comment.controller.js";

const router = express.Router();

router.get("/", commentController.getComments);
router.put("/:commentId", commentController.updateComment);
router.delete("/:commentId", commentController.deleteComment);

export default router;
