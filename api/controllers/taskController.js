import * as taskService from "../services/taskService.js";
import * as assignmentService from "../services/assignmentService.js";

// ===================================================================
//                        System Stats
// ===================================================================
export const getTaskStats = async (req, res) => {
  try {
    return res.status(200).send(taskService.getTaskStats());
  } catch (error) {
    return res.status(500).send({ message: "Error fetching task stats" });
  }
};

// ===================================================================
//                      CRUD Controllers
// ===================================================================
export const getTasks = async (req, res) => {
  try {
    const { sort, search, done } = req.query;
    const params = {
      sort: sort || null,
      search: search || null,
      done: done || null,
    };
    const tasks = taskService.getTasks(params);
    if (tasks.length === 0) {
      return res.status(404).send({ message: "No tasks found" });
    }
    return res.status(200).send({ tasks });
  } catch (error) {
    return res.status(500).send({ message: "Error fetching tasks" });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, category, responsableName } = req.body;
    const newTask = taskService.createTask(title, category, responsableName);

    return res.status(201).send({ task: newTask });
  } catch (error) {
    return res.status(500).send({ message: "Error creating task" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, category, responsableName, completed, completedAt, tags } =
      req.body;
    const { id } = req.params;

    const taskData = {
      title,
      category,
      responsableName,
      completed,
      completedAt,
      tags,
    };

    const updatedTask = taskService.updateTask(id, taskData);

    if (!updatedTask) {
      return res.status(404).send({ message: "Task not found" });
    }

    return res.status(200).send({ task: updatedTask });
  } catch (error) {
    return res.status(500).send({ message: "Error updating task" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const isDeleted = taskService.deleteTask(id);

    if (!isDeleted) {
      return res.status(404).send({ message: "Task not found" });
    }

    return res.status(200).send({ message: "Task deleted" });
  } catch (error) {
    return res.status(500).send({ message: "Error deleting task" });
  }
};

// ===================================================================
//                      Assignments (Task x Users)
// ===================================================================
export const getAssignmentsByTaskId = async (req, res) => {
  try {
    const { id } = req.params;
    const assignments = assignmentService.getAssignmentsByTaskId(id);
    return res.status(200).send({ assignments });
  } catch (error) {
    return res.status(500).send({ message: "Error fetching assignments" });
  }
};

export const assignTaskToUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id; // Middleware resolveUser validate e set req.user
    const assignment = assignmentService.createAssignment(id, userId);
    if (!assignment) {
      return res
        .status(400)
        .send({ message: "Task already assigned to this user" });
    }
    return res.status(201).send({ assignment });
  } catch (error) {
    return res.status(500).send({ message: "Error assigning task to user" });
  }
};

export const removeTaskFromUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id; // Middleware resolveUser validate e set req.user
    const result = assignmentService.removeUserFromTask(id, userId);
    if (!result) {
      return res.status(404).send({ message: "Assignment not found" });
    }
    return res.status(200).send({ message: "User removed from task" });
  } catch (error) {
    return res.status(500).send({ message: "Error removing task from user" });
  }
};

// ===================================================================
//                          Task x Tags
// ===================================================================
export const getTagsByTaskId = async (req, res) => {
  try {
    const { id } = req.params;
    const task = taskService.getTaskById(parseInt(id));
    if (!task) {
      return res.status(404).send({ message: "Task not found" });
    }
    const tags = taskService.getTagsByTaskId(task);
    return res.status(200).send({ tags });
  } catch (error) {
    return res.status(500).send({ message: "Error fetching tags for task" });
  }
};

export const addTagToTask = async (req, res) => {
  try {
    const { id, tagId } = req.params;
    const updatedTask = taskService.addTagToTask(id, tagId);
    if (!updatedTask) {
      return res.status(404).send({ message: "Task or Tag not found" });
    }
    return res.status(200).send({ task: updatedTask });
  } catch (error) {
    return res.status(500).send({ message: "Error adding tag to task" });
  }
};

export const removeTagFromTask = async (req, res) => {
  try {
    const { id, tagId } = req.params;
    const updatedTask = taskService.removeTagFromTask(id, tagId);
    if (!updatedTask) {
      return res.status(404).send({ message: "Task or Tag not found" });
    }
    return res.status(200).send({ task: updatedTask });
  } catch (error) {
    return res.status(500).send({ message: "Error removing tag from task" });
  }
};
