// @ts-nocheck
import db from "../lib/db.js";

export class UserRepository {
  // ============================================================
  //                          SELECTS
  // ============================================================
  async findAll(
    params = {
      sort: null,
      search: null,
    },
  ) {
    try {
      let query = "SELECT * FROM Users";
      const queryParams = [];

      // Filtro de busca por nome
      if (params.search) {
        query += " WHERE name LIKE ?";
        queryParams.push(`%${params.search}%`);
      }

      // Ordenação
      if (params.sort === "desc") {
        query += " ORDER BY name DESC";
      } else if (params.sort === "asc") {
        query += " ORDER BY name ASC";
      }

      const [rows] = await db.query(query, queryParams);

      return rows;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  }

  async findById(userId) {
    try {
      const [rows] = await db.query("SELECT * FROM Users WHERE id = ?", [
        userId,
      ]);
      if (rows.length === 0) return null;

      const user = rows[0];
      return user;
    } catch (error) {
      console.error("Error fetching user by ID:", error);
      throw error;
    }
  }

  async findByEmail(email) {
    try {
      const [rows] = await db.query("SELECT * FROM Users WHERE email = ?", [
        email,
      ]);
      if (rows.length === 0) return null;

      const user = rows[0];
      return user;
    } catch (error) {
      console.error("Error fetching user by email:", error);
      throw error;
    }
  }

  // Obtém as estatísticas agregadas (Total, Ativos e Percentagem)
  async getStats() {
    try {
      const [rows] = await db.query(`
      SELECT 
        COUNT(*) as totalUsers, 
        SUM(active = 1) as activeUsers 
      FROM Users
    `);

      const stats = rows[0];
      const totalUsers = Number(stats.totalUsers) || 0;
      const activeUsers = Number(stats.activeUsers) || 0;

      let activePercentage = 0;
      if (totalUsers > 0) {
        activePercentage = (activeUsers / totalUsers) * 100;
      }

      return {
        totalUsers,
        activeUsers,
        activePercentage,
      };
    } catch (error) {
      console.error("Error fetching user statistics:", error);
      throw error;
    }
  }

  // ============================================================
  //                         INSERTS
  // ============================================================
  async create(name, email) {
    try {
      const [result] = await db.query(
        "INSERT INTO Users (name, email) VALUES (?, ?)",
        [name, email],
      );

      return result;
    } catch (error) {
      console.error("Error creating new user:", error);
      throw error;
    }
  }

  // ============================================================
  //                         UPDATES
  // ============================================================
  async update(userId, name, email) {
    try {
      const [result] = await db.query(
        "UPDATE Users SET name = ?, email = ? WHERE id = ?",
        [name, email, userId],
      );

      return result;
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  }

  // Atualiza apenas o status de atividade (PATCH)
  async updateActiveStatus(id, active) {
    try {
      const [result] = await db.query(
        "UPDATE Users SET active = ? WHERE id = ?",
        [active, id],
      );

      return result;
    } catch (error) {
      console.error("Error updating user active status:", error);
      throw error;
    }
  }

  async setAsActive(userId) {
    try {
      const [result] = await db.query(
        "UPDATE Users SET active = 1 WHERE id = ?",
        [userId],
      );

      return result;
    } catch (error) {
      console.error("Error updating user active status:", error);
      throw error;
    }
  }

  async setAsUnactive(userId) {
    try {
      const [result] = await db.query(
        "UPDATE Users SET active = 0 WHERE id = ?",
        [userId],
      );

      return result;
    } catch (error) {
      console.error("Error updating user active status:", error);
      throw error;
    }
  }

  // ============================================================
  //                         DELETES
  // ============================================================
  async delete(id) {
    try {
      const [result] = await db.query("DELETE FROM Users WHERE id = ?", [id]);
      return result;
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  }
}

const userRepository = new UserRepository();
export default userRepository;
