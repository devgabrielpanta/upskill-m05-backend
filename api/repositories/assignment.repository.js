// @ts-nocheck
import db from "../lib/db.js";

class AssignmentRepository {
  // ============================================================
  //                          SELECTS
  // ============================================================
  async findAll() {
    try {
      const [rows] = await db.query(`
      SELECT 
        a.id,
        a.task_id,
        a.user_id,
        t.title as taskTitle,
        u.name as userName,
        u.email as userEmail
      FROM Assignments a
      INNER JOIN Tasks t ON a.task_id = t.id
      INNER JOIN Users u ON a.user_id = u.id
      ORDER BY a.id DESC
    `);

      return rows;
    } catch (error) {
      console.error("Error fetching assignments:", error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const [rows] = await db.query("SELECT * FROM Assignments WHERE id = ?", [
        id,
      ]);
      if (rows.length === 0) return null;

      return rows[0];
    } catch (error) {
      console.error("Error fetching assignment by ID:", error);
      throw error;
    }
  }

  async findByUserId(userId) {
    try {
      const [rows] = await db.query(
        `
        SELECT 
          a.id as assignmentId,
        t.* FROM Assignments a
      INNER JOIN Tasks t ON a.task_id = t.id
      WHERE a.user_id = ?
      ORDER BY t.title ASC
    `,
        [userId],
      );
      return rows;
    } catch (error) {
      console.error("Error fetching assignments by user ID:", error);
      throw error;
    }
  }

  async findByTaskId(taskId) {
    try {
      const [rows] = await db.query(
        `
        SELECT 
          a.id as assignmentId,
        t.* FROM Assignments a
      INNER JOIN Tasks t ON a.task_id = t.id
      WHERE a.task_id = ?
      ORDER BY t.title ASC
    `,
        [taskId],
      );
      return rows;
    } catch (error) {
      console.error("Error fetching assignments by task ID:", error);
      throw error;
    }
  }

  async findByTaskIdAndUserId(taskId, userId) {
    try {
      const [rows] = await db.query(
        "SELECT * FROM Assignments WHERE task_id = ? AND user_id = ?",
        [taskId, userId],
      );
      return rows;
    } catch (error) {
      console.error("Error fetching assignment by task ID and user ID:", error);
      throw error;
    }
  }

  // ============================================================
  //                         INSERTS
  // ============================================================

  async create(taskId, userId) {
    try {
      const [result] = await db.query(
        "INSERT INTO Assignments (task_id, user_id) VALUES (?, ?)",
        [taskId, userId],
      );
      return result;
    } catch (error) {
      console.error("Error creating assignment:", error);
      throw error;
    }
  }

  // ============================================================
  //                         DELETES
  // ============================================================

  async delete(id) {
    try {
      const [result] = await db.query(
        "DELETE FROM Assignments WHERE id = ?",
        [id],
      );
      return result;
    } catch (error) {
      console.error("Error deleting assignment by ID:", error);
      throw error;
    }
  }

  async deleteByUserAndTask(userId, taskId) {
    try {
      const [result] = await db.query(
        "DELETE FROM Assignments WHERE user_id = ? AND task_id = ?",
        [userId, taskId],
      );
      return result;
    } catch (error) {
      console.error("Error deleting assignment by user ID and task ID:", error);
      throw error;
    }
  }

  async deleteAllByTask(taskId) {
    try {
      const [result] = await db.query(
        "DELETE FROM Assignments WHERE task_id = ?",
        [taskId],
      );
      return result;
    } catch (error) {
      console.error("Error deleting assignment by task ID:", error);
      throw error;
    }
  }

  async deleteAllByUser(userId) {
    try {
      const [result] = await db.query(
        "DELETE FROM Assignments WHERE user_id = ?",
        [userId],
      );
      return result;
    } catch (error) {
      console.error("Error deleting assignment by user ID:", error);
      throw error;
    }
  }
}

const assignmentRepository = new AssignmentRepository();

export default assignmentRepository;
