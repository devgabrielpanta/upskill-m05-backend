// @ts-nocheck
import db from "../lib/db.js";

class TaskRepository {
  // ============================================================
  //                          SELECTS
  // ============================================================
  async findAll(
    params = {
      sort: null,
      search: null,
      done: null,
    },
  ) {
    try {
      let query = `SELECT 
    t.*,
    (
        SELECT GROUP_CONCAT(tg.title)
        FROM Tags tg
        JOIN Task_Tags tt ON tg.id = tt.tag_id
        WHERE tt.task_id = t.id
    ) AS tags
    FROM Tasks t
      WHERE 1=1`;
      const queryParams = [];

      // Filtro de busca por título
      if (params.search) {
        query += " AND t.title LIKE ?";
        queryParams.push(`%${params.search}%`);
      }

      // Filtro de status (done)
      if (params.done !== undefined && params.done !== null) {
        query += " AND t.completed = ?";
        // Converte a string 'true'/'false' ou booleano para 1 ou 0 do MySQL
        queryParams.push(
          params.done === "true" || params.done === true ? 1 : 0,
        );
      }

      // Ordenação (por padrão será o ID ascendente se não for passado sort)
      if (params.sort === "desc") {
        query += " ORDER BY t.title DESC";
      } else if (params.sort === "asc") {
        query += " ORDER BY t.title ASC";
      }

      const [rows] = await db.query(query, queryParams);

      return rows;
    } catch (error) {
      console.error("Error fetching tasks:", error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const [rows] = await db.query(
        "SELECT t.*, (SELECT GROUP_CONCAT(tg.title) FROM Tags tg JOIN Task_Tags tt ON tg.id = tt.tag_id WHERE tt.task_id = t.id) AS tags FROM Tasks t WHERE t.id = ?",
        [id],
      );
      if (rows.length === 0) return null;

      return rows[0];
    } catch (error) {
      console.error("Error fetching task by ID:", error);
      throw error;
    }
  }

  // Estatísticas agregadas das tarefas
  async getStats() {
    try {
      const [rows] = await db.query(`
      SELECT 
        COUNT(*) as totalTasks, 
        SUM(completed = 1) as completedTasks,
        SUM(completed = 0) as pendingTasks
      FROM Tasks
      GROUP BY id
    `);

      const stats = rows[0];
      return {
        totalTasks: Number(stats.totalTasks) || 0,
        completedTasks: Number(stats.completedTasks) || 0,
        pendingTasks: Number(stats.pendingTasks) || 0,
      };
    } catch (error) {
      console.error("Error fetching task statistics:", error);
      throw error;
    }
  }

  // ============================================================
  //                         INSERTS
  // ============================================================
  async create(title, category, userId) {
    try {
      const [result] = await db.query(
        "INSERT INTO Tasks (title, category, user_id) VALUES (?, ?, ?)",
        [title, category, userId],
      );

      return result;
    } catch (error) {
      console.error("Error creating new task:", error);
      throw error;
    }
  }

  // ============================================================
  //                         UPDATES
  // ============================================================
  async update(id, title, category) {
    try {
      const [result] = await db.query(
        "UPDATE Tasks SET title = ?, category = ? WHERE id = ?",
        [title, category, id],
      );

      return result;
    } catch (error) {
      console.error("Error updating task:", error);
      throw error;
    }
  }

  async markAsCompleted(id) {
    try {
      const [result] = await db.query(
        "UPDATE Tasks SET completed = 1, completedAt = NOW() WHERE id = ?",
        [id],
      );

      return result;
    } catch (error) {
      console.error("Error marking task as completed:", error);
      throw error;
    }
  }

  async markAsIncompleted(id) {
    try {
      const [result] = await db.query(
        "UPDATE Tasks SET completed = 0, completedAt = NULL WHERE id = ?",
        [id],
      );

      return result;
    } catch (error) {
      console.error("Error marking task as incompleted:", error);
      throw error;
    }
  }

  // ============================================================
  //                         DELETES
  // ============================================================
  async delete(id) {
    try {
      const [result] = await db.query("DELETE FROM Tasks WHERE id = ?", [id]);
      return result;
    } catch (error) {
      console.error("Error deleting task:", error);
      throw error;
    }
  }
}

const taskRepository = new TaskRepository();
export default taskRepository;
