import express from "express";
import * as taskController from "../controllers/taskController.js";
import * as commentController from "../controllers/commentController.js";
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
router.put("/:id", taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

// ===================================================================
//                        Task x Comments
// ===================================================================
router.get("/:id/comments", commentController.getCommentsByTaskId);
router.post(
  "/:id/comments/:userId",
  resolveUser("userId"),
  commentController.createComment,
);

// ===================================================================
//                        Task x Tags
// ===================================================================
router.get("/:id/tags", taskController.getTagsByTaskId);
router.post("/:id/tags/:tagId", taskController.addTagToTask);
router.delete("/:id/tags/:tagId", taskController.removeTagFromTask);

// ===================================================================
//                        Task x Assignments
// ===================================================================
router.get("/:id/assignments", taskController.getAssignmentsByTaskId);
router.post(
  "/:id/assignments/:userId",
  resolveUser("userId"),
  taskController.assignTaskToUser,
);
router.delete(
  "/:id/assignments/:userId",
  resolveUser("userId"),
  taskController.removeTaskFromUser,
);

export default router;
