import taskTagRepository from "../repositories/taskTag.repository.js";
import taskRepository from "../repositories/task.repository.js";

export const getTasksByTagId = async (tagId) => {
  return await taskTagRepository.findAllTaskByTagId(parseInt(tagId));
};

export const getTagsByTaskId = async (taskId) => {
  return await taskTagRepository.findAllTagByTaskId(parseInt(taskId));
};

export const addTagToTask = async (taskId, tagId) => {
  const taskIdInt = parseInt(taskId);
  const tagIdInt = parseInt(tagId);

  const tagged = await taskTagRepository.create(taskIdInt, tagIdInt);
  if (!tagged || !("affectedRows" in tagged) || tagged.affectedRows === 0) {
    throw new Error("Failed to add tag to task");
  }

  const updatedTask = await taskRepository.findById(taskIdInt);
  if (!updatedTask) {
    throw new Error("Task not found");
  }

  return updatedTask;
};

export const removeTagFromTask = async (taskId, tagId) => {
  const taskIdInt = parseInt(taskId);
  const tagIdInt = parseInt(tagId);
  const result = await taskTagRepository.deleteByTaskIdAndTagId(
    taskIdInt,
    tagIdInt,
  );
  if (!result) {
    throw new Error("Task not found or failed to delete");
  }

  const updatedTask = await taskRepository.findById(taskIdInt);
  if (!updatedTask) {
    throw new Error("Task not found");
  }

  return updatedTask;
};

export const removeTagFromAllTasks = async (tagId) => {
  const result = await taskTagRepository.deleteByTagId(parseInt(tagId));
  if (!result) {
    throw new Error("Tag not found or failed to delete");
  }

  return result;
};
