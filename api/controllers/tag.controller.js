import * as tagService from "../services/tag.service.js";
import * as taskTagService from "../services/taskTag.service.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createTag = async (req, res) => {
  try {
    const { title, color } = req.body;
    if (!title || !color) {
      return res.status(400).json({ message: "Title and color are required" });
    }

    const newTag = await tagService.createTag(title, color);
    return res.status(201).json(newTag);
  } catch (error) {
    console.log("Error creating tag:", error);
    return res.status(500).json({ message: "Error creating tag" });
  }
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getAllTags = async (req, res) => {
  try {
    const tags = await tagService.getAllTags();
    if (Array.isArray(tags) && tags.length === 0) {
      return res.status(200).json({ tags: [] });
    }

    return res.status(200).json({ tags });
  } catch (error) {
    console.log("Error fetching tags:", error);
    return res.status(500).json({ message: "Error fetching tags" });
  }
};

export const getTasksByTagId = async (req, res) => {
  try {
    const { tagId } = req.params;

    const tasks = await taskTagService.getTasksByTagId(tagId);
    if (Array.isArray(tasks) && tasks.length === 0) {
      return res.status(200).json({ tasks: [] });
    }

    return res.status(200).json({ tasks });
  } catch (error) {
    console.log("Error fetching tasks for tag:", error);
    return res.status(500).json({ message: "Error fetching tasks for tag" });
  }
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateTag = async (req, res) => {
  try {
    const { tagId } = req.params;
    const { title, color } = req.body;

    const updatedTag = await tagService.updateTag(tagId, title, color);
    if (!updatedTag) {
      return res.status(404).json({ message: "Tag not found" });
    }

    return res.status(200).json(updatedTag);
  } catch (error) {
    console.log("Error updating tag:", error);
    return res.status(500).json({ message: "Error updating tag" });
  }
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteTag = async (req, res) => {
  try {
    const { tagId } = req.params;

    const deleted = await tagService.deleteTag(tagId);
    if (!deleted) {
      return res.status(404).json({ message: "Tag not found" });
    }
    
    return res.status(200).json({ message: "Tag deleted successfully" });
  } catch (error) {
    console.log("Error deleting tag:", error);
    return res.status(500).json({ message: "Error deleting tag" });
  }
};
