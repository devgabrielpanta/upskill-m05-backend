import * as taskService from "../services/taskService.js";

export const getTasks = (req, res) => {
  const tasks = taskService.getTasks();
  const { sort, search } = req.query;
  if (sort === "asc") {
    tasks.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "desc") {
    tasks.sort((a, b) => b.title.localeCompare(a.title));
  }
  if (search) {
    const searchLower = search.toLowerCase();
    tasks = tasks.filter((task) =>
      task.title.toLowerCase().includes(searchLower),
    );
  }
  return res.status(200).send({ tasks });
};

export const getTaskStats = (req, res) => {
  return res.status(200).send(taskService.getTaskStats());
};

export const createTask = async (req, res) => {
  const { title, category, responsableName } = req.body;
  const newTask = taskService.createTask(title, category, responsableName);

  return res.status(201).send({ task: newTask });
};

export const updateTask = async (req, res) => {
  const { title, category, responsableName, completed, completedAt } = req.body;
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
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;

  const isDeleted = taskService.deleteTask(id);

  if (!isDeleted) {
    return res.status(404).send({ message: "Task not found" });
  }

  return res.status(200).send({ message: "Task deleted" });
};
