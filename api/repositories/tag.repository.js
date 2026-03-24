// @ts-nocheck
import db from "../lib/db.js";

export class TagRepository {
  // ============================================================
  //                          SELECTS
  // ============================================================
  async findAll() {
    try {
      const [rows] = await db.query("SELECT * FROM Tags ORDER BY title ASC");
      return rows;
    } catch (error) {
      console.error("Error fetching all tags:", error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const [rows] = await db.query("SELECT * FROM Tags WHERE id = ?", [id]);
      if (rows.length === 0) return null;

      return rows[0];
    } catch (error) {
      console.error("Error fetching tag by ID:", error);
      throw error;
    }
  }

  // ============================================================
  //                         INSERTS
  // ============================================================
  async create(tag) {
    try {
      const { title, color } = tag;

      const [result] = await db.query(
        "INSERT INTO Tags (title, color) VALUES (?, ?)",
        [title, color],
      );

      return result;
    } catch (error) {
      console.error("Error creating new tag:", error);
      throw error;
    }
  }

  // ============================================================
  //                         UPDATES
  // ============================================================
  async update(id, tag) {
    try {
      const { title, color } = tag;

      const [result] = await db.query(
        "UPDATE Tags SET title = ?, color = ? WHERE id = ?",
        [title, color, id],
      );

      return result;
    } catch (error) {
      console.error("Error updating tag:", error);
      throw error;
    }
  }

  // ============================================================
  //                         DELETES
  // ============================================================
  async delete(id) {
    try {
      const [result] = await db.query("DELETE FROM Tags WHERE id = ?", [id]);
      return result;
    } catch (error) {
      console.error("Error deleting tag:", error);
      throw error;
    }
  }
}

const tagRepository = new TagRepository();
export default tagRepository;
