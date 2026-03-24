import * as taskTagService from "../services/taskTag.service.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const addTagToTask = async (req, res) => {
  try {
    const { taskId, tagId } = req.params;

    const updatedTask = await taskTagService.addTagToTask(taskId, tagId);
    if (!updatedTask) {
      return res.status(404).json({ message: "Task or Tag not found" });
    }

    return res.status(200).json({ task: updatedTask });
  } catch (error) {
    console.log("Error adding tag to task:", error);
    return res.status(500).json({ message: "Error adding tag to task" });
  }
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getTagsByTaskId = async (req, res) => {
  try {
    const { taskId } = req.params;

    const tags = await taskTagService.getTagsByTaskId(taskId);
    if (!Array.isArray(tags) || tags.length === 0) {
      return res.status(200).json({ tags: [] });
    }

    return res.status(200).json({ tags });
  } catch (error) {
    console.log("Error fetching tags for task:", error);
    return res.status(500).json({ message: "Error fetching tags for task" });
  }
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const removeTagFromTask = async (req, res) => {
  try {
    const { taskId, tagId } = req.params;

    const updatedTask = await taskTagService.removeTagFromTask(taskId, tagId);
    if (!updatedTask) {
      return res.status(404).json({ message: "Task or Tag not found" });
    }
    
    return res.status(200).json({ task: updatedTask });
  } catch (error) {
    console.log("Error removing tag from task:", error);
    return res.status(500).json({ message: "Error removing tag from task" });
  }
};
