import express from "express";
import * as taskController from "../controllers/task.controller.js";
import * as commentController from "../controllers/comment.controller.js";
import * as taskTagController from "../controllers/taskTag.controller.js";
import * as assignmentController from "../controllers/assignment.controller.js";
import { resolveUser } from "../middlewares/resolveEntityParam.js";

const router = express.Router();

// ===================================================================
//                    Get Tasks with Filters
// ===================================================================
// - `sort`: ordena as tarefas por data de criação (`asc` para ascendente, `desc` para descendente).
// - `search`: filtra as tarefas cujo título contenha a string de busca (case-insensitive).
// - `done`: filtra as tarefas pelo status de conclusão (`true` ou `false`).
router.get("/", taskController.getTasks);

// ===================================================================
//                      Task CRUD Operations
// ===================================================================
router.get("/stats", taskController.getTaskStats);
router.post("/", taskController.createTask);
router.put("/:taskId", taskController.updateTask);
router.patch("/:taskId/complete", taskController.toggleTaskCompleted);
router.delete("/:taskId", taskController.deleteTask);

// ===================================================================
//                        Task x Comments
// ===================================================================
router.get("/:taskId/comments", commentController.getCommentsByTaskId);
router.post(
  "/:taskId/comments/:userId",
  resolveUser("userId"),
  commentController.createComment,
);

// ===================================================================
//                        Task x Tags
// ===================================================================
router.get("/:taskId/tags", taskTagController.getTagsByTaskId);
router.post("/:taskId/tags/:tagId", taskTagController.addTagToTask);
router.delete("/:taskId/tags/:tagId", taskTagController.removeTagFromTask);

// ===================================================================
//                        Task x Assignments
// ===================================================================
router.get("/:taskId/assignments", assignmentController.getAssignmentsByTaskId);
router.post(
  "/:taskId/assignments/:userId",
  resolveUser("userId"),
  assignmentController.assignTaskToUser,
);
router.delete(
  "/:taskId/assignments/:userId",
  resolveUser("userId"),
  assignmentController.removeTaskFromUser,
);

export default router;
