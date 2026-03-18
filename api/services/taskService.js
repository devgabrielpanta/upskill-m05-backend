import { getTagById } from "./tagService.js";
import { deleteAssignmentsByTaskId } from "./assignmentService.js";
import { deleteCommentsByTaskId } from "./commentService.js";

const taskList = [
  {
    id: 1,
    title: "Sample Task",
    category: "General",
    completed: false,
    responsableName: "John Doe",
    completedAt: null,
    tags: [1],
  },
  {
    id: 2,
    title: "Another Task",
    category: "Work",
    completed: true,
    responsableName: "Jane Smith",
    completedAt: "2024-06-01T10:00:00Z",
    tags: [],
  },
];

export const getTasks = (
  params = {
    sort: null,
    search: null,
    done: null,
  },
) => {
  let tasks = [...taskList];

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    tasks = tasks.filter((task) =>
      task.title.toLowerCase().includes(searchLower),
    );
  }

  switch (params.sort) {
    case "desc":
      tasks.sort((a, b) => b.title.localeCompare(a.title));
      break;
    default:
      tasks.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  switch (params.done) {
    case "true":
      tasks = tasks.filter((task) => task.completed === true);
      break;
    case "false":
      tasks = tasks.filter((task) => task.completed === false);
      break;
    default:
      break;
  }

  return tasks;
};

export const getTaskById = (id) => {
  return taskList.find((task) => task.id === parseInt(id));
};

export const getTaskStats = () => {
  let stats = {
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
  };

  taskList.forEach((task) => {
    stats.totalTasks++;
    if (task.completed) {
      stats.completedTasks++;
    } else {
      stats.pendingTasks++;
    }
  });
  return stats;
};

export const createTask = (title, category, responsableName) => {
  const newTask = {
    id: taskList.length + 1,
    title,
    category,
    completed: false,
    responsableName,
    completedAt: null,
    tags: [],
  };
  taskList.push(newTask);
  return newTask;
};

export const updateTask = (id, taskData) => {
  const { title, category, responsableName, completed, completedAt, tags } =
    taskData;
  const taskIndex = taskList.findIndex((task) => task.id === parseInt(id));

  if (taskIndex === -1) {
    return null;
  }

  taskList[taskIndex].title = title;
  taskList[taskIndex].category = category;
  taskList[taskIndex].responsableName = responsableName;
  taskList[taskIndex].completed = completed;
  taskList[taskIndex].completedAt = completedAt;
  taskList[taskIndex].tags = tags;

  return taskList[taskIndex];
};

export const deleteTask = (id) => {
  const taskIndex = taskList.findIndex((task) => task.id === parseInt(id));

  if (taskIndex === -1) {
    return false;
  }

  deleteAssignmentsByTaskId(id); // ON DELETE CASCADE
  deleteCommentsByTaskId(id); // ON DELETE CASCADE
  taskList.splice(taskIndex, 1);
  return true;
};

// ===================================================================
//                          Task x Tags
// ===================================================================
export const getTasksByTagId = (tagId) => {
  return taskList.filter((task) => task.tags.includes(parseInt(tagId)));
};

export const getTagsByTaskId = (task) => {
  return task.tags.map((tagId) => getTagById(tagId));
};

export const addTagToTask = (taskId, tagId) => {
  const taskIdInt = parseInt(taskId);
  const tagIdInt = parseInt(tagId);
  const tag = getTagById(tagIdInt);
  const task = getTaskById(taskIdInt);
  if (!task || !tag) {
    return null;
  }
  if (!task.tags.includes(tagIdInt)) {
    task.tags.push(tagIdInt);
  }
  return task;
};

export const removeTagFromTask = (taskId, tagId) => {
  const taskIdInt = parseInt(taskId);
  const tagIdInt = parseInt(tagId);
  const tag = getTagById(tagIdInt);
  const task = getTaskById(taskIdInt);
  if (!task || !tag) {
    return null;
  }
  const tagIndex = task.tags.indexOf(tagIdInt);
  if (tagIndex !== -1) {
    task.tags.splice(tagIndex, 1);
  }
  return task;
};

export const removeTagFromAllTasks = (tagId) => {
  const tagIdInt = parseInt(tagId);
  taskList.forEach((task) => {
    const tagIndex = task.tags.indexOf(tagIdInt);
    if (tagIndex !== -1) {
      task.tags.splice(tagIndex, 1);
    }
  });
};
