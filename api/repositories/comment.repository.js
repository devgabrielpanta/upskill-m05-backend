// @ts-nocheck
import db from "../lib/db.js";

class CommentRepository {
  // ============================================================
  //                          SELECTS
  // ============================================================
  async findAll() {
    try {
      const [rows] = await db.query("SELECT * FROM Comments ORDER BY id DESC");
      return rows;
    } catch (error) {
      console.error("Error fetching all comments:", error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const [rows] = await db.query("SELECT * FROM Comments WHERE id = ?", [
        id,
      ]);
      if (rows.length === 0) return null;
      return rows[0];
    } catch (error) {
      console.error("Error fetching comment by ID:", error);
      throw error;
    }
  }

  async findByTaskId(taskId) {
    try {
      const [rows] = await db.query(
        `
      SELECT 
        c.*, 
        u.name as userName, 
        u.email as userEmail 
      FROM Comments c
      INNER JOIN Users u ON c.user_id = u.id
      WHERE c.task_id = ?
      ORDER BY c.id ASC
    `,
        [taskId],
      );

      return rows;
    } catch (error) {
      console.error("Error fetching comments by Task ID:", error);
      throw error;
    }
  }

  async findByUserId(userId) {
    try {
      const [rows] = await db.query(
        `
        SELECT u.name as userName, c.text, c.id as commentId, c.task_id as taskId
        FROM Comments c
        INNER JOIN Users u ON c.user_id = u.id
        WHERE c.user_id = ?
        ORDER BY c.id DESC
    `,
        [userId],
      );

      return rows;
    } catch (error) {
      console.error("Error fetching comments by User ID:", error);
      throw error;
    }
  }
  // ============================================================
  //                         INSERTS
  // ============================================================
  async create(comment) {
    try {
      const { taskId, userId, text } = comment;

      const [result] = await db.query(
        "INSERT INTO Comments (task_id, user_id, text) VALUES (?, ?, ?)",
        [taskId, userId, text],
      );

      return result;
    } catch (error) {
      console.error("Error creating comment:", error);
      throw error;
    }
  }

  // ============================================================
  //                         UPDATES
  // ============================================================
  async update(id, text) {
    try {
      const [result] = await db.query(
        "UPDATE Comments SET text = ? WHERE id = ?",
        [text, id],
      );

      return result.affectedRows > 0;
    } catch (error) {
      console.error("Error updating comment:", error);
      throw error;
    }
  }
  // ============================================================
  //                         DELETES
  // ============================================================
  async delete(commentId) {
    try {
      const [result] = await db.query("DELETE FROM Comments WHERE id = ?", [
        commentId,
      ]);
      return result;
    } catch (error) {
      console.error("Error deleting comment:", error);
      throw error;
    }
  }

  async deleteByTask(taskId) {
    try {
      const [result] = await db.query(
        "DELETE FROM Comments WHERE task_id = ?",
        [taskId],
      );
      return result;
    } catch (error) {
      console.error("Error deleting comment:", error);
      throw error;
    }
  }

  async deleteByUser(userId) {
    try {
      const [result] = await db.query(
        "DELETE FROM Comments WHERE user_id = ?",
        [userId],
      );
      return result;
    } catch (error) {
      console.error("Error deleting comment:", error);
      throw error;
    }
  }
}

const commentRepository = new CommentRepository();

export default commentRepository;
