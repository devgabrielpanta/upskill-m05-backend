import * as notificationService from "../services/notification.service.js";

// ============================================================
//                          (R)EAD
// ============================================================
export const getNotifications = async (req, res) => {
  try {
    const notifications = await notificationService.getAllNotifications();
    if (Array.isArray(notifications) && notifications.length === 0) {
      return res.status(200).json({ notifications: [] });
    }

    return res.status(200).json({ notifications });
  } catch (error) {
    console.log("Error fetching notifications:", error);
    return res.status(500).json({ message: "Error fetching notifications" });
  }
};

export const getNotificationsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const notifications = await notificationService.getNotificationsByUserId(userId);
    if (Array.isArray(notifications) && notifications.length === 0) {
      return res.status(200).json({ notifications: [] });
    }

    return res.status(200).json({ notifications });
  } catch (error) {
    console.log("Error fetching notifications for this user:", error);
    return res
      .status(500)
      .json({ message: "Error fetching notifications for this user" });
  }
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateNotification = async (req, res) => {
  try {
    const { read } = req.body;
    const { notificationId } = req.params;

    const updatedNotification = await notificationService.markNotificationAsRead(
      notificationId,
      read,
    );

    return res.status(200).json({ notification: updatedNotification });
  } catch (error) {
    console.log("Error updating notification:", error);
    return res.status(500).json({ message: "Error updating notification" });
  }
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;

    const isDeleted = await notificationService.deleteNotification(notificationId);
    if (!isDeleted) {
      return res.status(404).json({ message: "Notification not found" });
    }
    
    return res
      .status(200)
      .json({ message: "Notification deleted successfully" });
  } catch (error) {
    console.log("Error deleting notification:", error);
    return res.status(500).json({ message: "Error deleting notification" });
  }
};
