import * as taskService from "../services/taskService.js";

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

export const getTaskStats = async (req, res) => {
  try {
    return res.status(200).send(taskService.getTaskStats());
  } catch (error) {
    return res.status(500).send({ message: "Error fetching task stats" });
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
    const { title, category, responsableName, completed, completedAt } =
      req.body;
    const { id } = req.params;

    const updatedTask = taskService.updateTask(
      id,
      title,
      category,
      responsableName,
      completed,
      completedAt,
    );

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
