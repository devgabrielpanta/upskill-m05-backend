import express from "express";
import * as notificationController from "../controllers/notification.controller.js";

const router = express.Router();

router.get("/", notificationController.getNotifications);
router.patch("/:notificationId", notificationController.updateNotification);
router.delete("/:notificationId", notificationController.deleteNotification);

export default router;
