import express from "express";
import * as userController from "../controllers/userController.js";
import * as commentController from "../controllers/commentController.js";
import * as notificationController from "../controllers/notificationController.js";
import { resolveUser } from "../middlewares/resolveEntityParam.js";

const router = express.Router();

router.get("/stats", userController.getUserStats);

// ===================================================================
//                      User CRUD Operations
// ===================================================================
router.get("/", userController.getUsers);
router.post("/", userController.createUser);
router.use("/:id", resolveUser("id")); // Middleware to check if user exists for routes with :id
router.put("/:id", userController.updateUser);
router.patch("/:id", userController.toggleActiveUser);
router.delete("/:id", userController.deleteUser);

// ===================================================================
//              User's Comments, Notifications, Assignments
// ===================================================================
router.get("/:id/comments", commentController.getCommentsByUserId);
router.get(
  "/:id/notifications",
  notificationController.getNotificationsByUserId,
);
router.get("/:id/assignments", userController.getUserAssignments);

export default router;
