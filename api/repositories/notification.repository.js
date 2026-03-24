// @ts-nocheck
import db from "../lib/db.js";

class NotificationRepository {
  // ============================================================
  //                          SELECTS
  // ============================================================
  async findAll() {
    try {
      const [rows] = await db.query(
        "SELECT * FROM Notifications ORDER BY id DESC",
      );
      return rows;
    } catch (error) {
      console.error("Error fetching all notifications:", error);
      throw error;
    }
  }

  async findById(notificationId) {
    try {
      const [rows] = await db.query(
        "SELECT * FROM Notifications WHERE id = ?",
        [notificationId],
      );
      return rows;
    } catch (error) {
      console.error("Error fetching notification by ID:", error);
      throw error;
    }
  }

  async findAllByUserId(userId) {
    try {
      const [rows] = await db.query(
        "SELECT * FROM Notifications WHERE user_id = ? ORDER BY id DESC",
        [userId],
      );
      return rows;
    } catch (error) {
      console.error("Error fetching notifications by user ID:", error);
      throw error;
    }
  }

  // ============================================================
  //                         INSERTS
  // ============================================================
  async create(userId, text) {
    try {

      const [result] = await db.query(
        "INSERT INTO Notifications (user_id, message) VALUES (?, ?)",
        [userId, text],
      );

      return result;
    } catch (error) {
      console.error("Error creating notification:", error);
      throw error;
    }
  }
  // ============================================================
  //                         UPDATES
  // ============================================================
  async markAsRead(notificationId) {
    try {
      const [result] = await db.query(
        "UPDATE Notifications SET is_read = 1 WHERE id = ?",
        [notificationId],
      );
      return result;
    } catch (error) {
      console.error("Error marking notification as read:", error);
      throw error;
    }
  }
  async markAsUnread(notificationId) {
    try {
      const [result] = await db.query(
        "UPDATE Notifications SET is_read = 0 WHERE id = ?",
        [notificationId],
      );
      return result;
    } catch (error) {
      console.error("Error marking notification as unread:", error);
      throw error;
    }
  }
  
  // ============================================================
  //                         DELETES
  // ============================================================
  async delete(notificationId) {
    try {
      const [result] = await db.query(
        "DELETE FROM Notifications WHERE id = ?",
        [notificationId],
      );
      return result;
    } catch (error) {
      console.error("Error deleting notification:", error);
      throw error;
    }
  }
}

const notificationRepository = new NotificationRepository();

export default notificationRepository;
