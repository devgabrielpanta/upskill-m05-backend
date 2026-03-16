import * as taskService from "../services/taskService.js";

export const getTasks = (req, res) => {
  const tasks = taskService.getTasks();
  return res.status(200).send({ tasks });
};

export const createTask = async (req, res) => {
  const { title } = req.body;
  const newTask = taskService.createTask(title);

  return res.status(201).send({ task: newTask });
};

export const updateTask = async (req, res) => {
  const { title } = req.body;
  const { id } = req.params;

  const updatedTask = taskService.updateTask(id, title);

  if (!updatedTask) {
    return res.status(404).send({ message: "Task not found" });
  }

  return res.status(200).send({ task: updatedTask });
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;

  const isDeleted = taskService.deleteTask(id);

  if (!isDeleted) {
    return res.status(404).send({ message: "Task not found" });
  }

  return res.status(200).send({ message: "Task deleted" });
};
