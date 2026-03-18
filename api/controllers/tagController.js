import * as tagService from "../services/tagService.js";
import * as taskService from "../services/taskService.js";

export const getAllTags = async (req, res) => {
  try {
    const tags = tagService.getAllTags();
    res.status(200).json(tags);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tags" });
  }
};

export const createTag = async (req, res) => {
  try {
    const { title, color } = req.body;
    //Validar nome da tag
    if (!title || !color) {
      return res.status(400).json({ message: "Title and color are required" });
    }
    const newTag = tagService.createTag(title, color);
    res.status(201).json(newTag);
  } catch (error) {
    res.status(500).json({ message: "Error creating tag" });
  }
};

export const updateTag = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, color } = req.body;
    const updatedTag = tagService.updateTag(id, title, color);
    if (!updatedTag) {
      return res.status(404).json({ message: "Tag not found" });
    }
    res.status(200).json(updatedTag);
  } catch (error) {
    res.status(500).json({ message: "Error updating tag" });
  }
};

export const deleteTag = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = tagService.deleteTag(id);
    if (!deleted) {
      return res.status(404).json({ message: "Tag not found" });
    }
    res.status(200).json({ message: "Tag deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting tag" });
  }
};

export const getTasksByTagId = async (req, res) => {
  try {
    const { id } = req.params;
    const tasks = taskService.getTasksByTagId(id);
    return res.status(200).send({ tasks });
  } catch (error) {
    res.status(500).json({ message: "Error fetching tasks for tag" });
  }
};
