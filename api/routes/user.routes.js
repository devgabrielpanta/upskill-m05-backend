import express from "express";
import * as userController from "../controllers/user.controller.js";
import * as commentController from "../controllers/comment.controller.js";
import * as notificationController from "../controllers/notification.controller.js";
import * as assignmentController from "../controllers/assignment.controller.js";
import { resolveUser } from "../middlewares/resolveEntityParam.js";

const router = express.Router();

router.get("/stats", userController.getUserStats);

// ===================================================================
//                      User CRUD Operations
// ===================================================================
router.get("/", userController.getUsers);
router.post("/", userController.createUser);

router.use("/:userId", resolveUser("userId"));
router.put("/:userId", userController.updateUser);
router.patch("/:userId", userController.toggleActiveUser);
router.delete("/:userId", userController.deleteUser);

// ===================================================================
//              User's Comments, Notifications, Assignments
// ===================================================================
router.get("/:userId/comments", commentController.getCommentsByUserId);
router.get(
  "/:userId/notifications",
  notificationController.getNotificationsByUserId,
);
router.get("/:userId/assignments", assignmentController.getUserAssignments);

export default router;
