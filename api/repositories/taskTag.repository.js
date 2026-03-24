// @ts-nocheck
import db from "../lib/db.js";

class TaskTagRepository {
  // ============================================================
  //                          SELECTS
  // ============================================================
  async findAllTaskByTagId(tagId) {
    try {
      const [rows] = await db.query(
        `
        SELECT t.*, (
            SELECT GROUP_CONCAT(tg.title)
            FROM Tags tg
            JOIN Task_Tags tt ON tg.id = tt.tag_id
            WHERE tt.task_id = t.id
        ) AS tags
        FROM Tasks t
        JOIN Task_Tags tt ON t.id = tt.task_id
        WHERE tt.tag_id = ?
    `,
        [tagId],
      );

      return rows;
    } catch (error) {
      console.error("Error fetching tasks for tag:", error);
      throw error;
    }
  }

  async findAllTagByTaskId(taskId) {
    try {
      const [rows] = await db.query(
        `
        SELECT tg.*
        FROM Tags tg
        JOIN Task_Tags tt ON tg.id = tt.tag_id
        WHERE tt.task_id = ?
    `,
        [taskId],
      );

      return rows;
    } catch (error) {
      console.error("Error fetching tags for task:", error);
      throw error;
    }
  }

  // ============================================================
  //                         INSERTS
  // ============================================================
  async create(taskId, tagId) {
    try {
      // INSERT IGNORE para não dar erro se a tag já estiver associada
      const [result] = await db.query(
        "INSERT IGNORE INTO Task_Tags (task_id, tag_id) VALUES (?, ?)",
        [taskId, tagId],
      );
      return result;
    } catch (error) {
      console.error("Error adding tag to task:", error);
      throw error;
    }
  }
  // ============================================================
  //                         DELETES
  // ============================================================
  async deleteByTaskIdAndTagId(taskId, tagId) {
    try {
      const [result] = await db.query(
        "DELETE FROM Task_Tags WHERE task_id = ? AND tag_id = ?",
        [taskId, tagId],
      );
      return result.affectedRows > 0;
    } catch (error) {
      console.error("Error removing tag from task:", error);
      throw error;
    }
  }

  async deleteByTagId(tagId) {
    try {
      const [result] = await db.query(
        "DELETE FROM Task_Tags WHERE tag_id = ?",
        [tagId],
      );
      return result.affectedRows > 0;
    } catch (error) {
      console.error("Error removing tag from all tasks:", error);
      throw error;
    }
  }
}

const taskTagRepository = new TaskTagRepository();
export default taskTagRepository;
