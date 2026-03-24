import * as taskService from "../services/task.service.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createTask = async (req, res) => {
  try {
    const { title, category, userId } = req.body;

    if (!title || !category || !userId) {
      return res
        .status(400)
        .json({ message: "Title, category, and user are required" });
    }

    const newTask = await taskService.createTask(title, category, userId);

    return res.status(201).json({ task: newTask });
  } catch (error) {
    console.log("Error creating task:", error);
    return res.status(500).json({ message: "Error creating task" });
  }
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getTaskStats = async (req, res) => {
  try {
    const stats = await taskService.getTaskStats();
    if (!stats) {
      return res.status(404).json({ message: "No task stats found" });
    }

    return res.status(200).json({ stats });
  } catch (error) {
    console.log("Error fetching task stats:", error);
    return res.status(500).json({ message: "Error fetching task stats" });
  }
};
export const getTasks = async (req, res) => {
  try {
    const { sort, search, done } = req.query;
    const params = {
      sort: sort || null,
      search: search || null,
      done: done || null,
    };

    const tasks = await taskService.getTasks(params);
    if (Array.isArray(tasks) && tasks.length === 0) {
      return res.status(200).json({ tasks: [] });
    }

    return res.status(200).json({ tasks });
  } catch (error) {
    console.log("Error fetching tasks:", error);
    return res.status(500).json({ message: "Error fetching tasks" });
  }
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateTask = async (req, res) => {
  try {
    const { title, category } = req.body;
    const { taskId } = req.params;

    const updatedTask = await taskService.updateTask(taskId, title, category);
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ task: updatedTask });
  } catch (error) {
    console.log("Error updating task:", error);
    return res.status(500).json({ message: "Error updating task" });
  }
};

// ============================================================
//                    STATUS UPDATES
// ============================================================
export const toggleTaskCompleted = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { completed } = req.body;

    if (completed === undefined) {
      return res.status(400).json({ message: "Missing 'completed' status in request body" });
    }

    const updatedTask = await taskService.toggleTaskCompleted(taskId, completed);
    
    return res.status(200).json({ task: updatedTask });
  } catch (error) {
    console.log("Error toggling task completion status:", error);
    return res.status(500).json({ message: "Error toggling task completion status" });
  }
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const deleted = await taskService.deleteTask(taskId);
    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    console.log("Error deleting task:", error);
    return res.status(500).json({ message: "Error deleting task" });
  }
};
