import { safeTextAgainstInjection } from "../utils/parseDatatypes.js";
import taskRepository from "../repositories/task.repository.js";
import { isTrue } from "../utils/validDatatype.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createTask = async (title, category, userId) => {
  const safeTitle = safeTextAgainstInjection(title);
  const safeCategory = safeTextAgainstInjection(category);
  const userIdInt = parseInt(userId);

  const result = await taskRepository.create(safeTitle, safeCategory, userIdInt);
  if (!result || !("insertId" in result)) {
    throw new Error("Failed to create task");
  }

  return {
    id: result.insertId,
    title: safeTitle,
    category: safeCategory,
    userId: userIdInt,
  };
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getTasks = async (
  params = {
    sort: null,
    search: null,
    done: null,
  },
) => {
  return await taskRepository.findAll(params);
};

export const getTaskById = async (taskId) => {
  const taskIdInt = parseInt(taskId);
  const task = await taskRepository.findById(taskIdInt);
  if (!task) {
    throw new Error("Task not found");
  }
  return task;
};

export const getTaskStats = async () => {
  return await taskRepository.getStats();
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateTask = async (taskId, title, category) => {
  const taskIdInt = parseInt(taskId);
  const safeTitle = safeTextAgainstInjection(title);
  const safeCategory = safeTextAgainstInjection(category);

  const result = await taskRepository.update(
    taskIdInt,
    safeTitle,
    safeCategory,
  );
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Failed to update task");
  }

  // Retrieve the updated task to return it
  const updatedTask = await taskRepository.findById(taskIdInt);
  if (!updatedTask) {
    throw new Error("Failed to retrieve updated task");
  }

  return updatedTask;
};

export const toggleTaskCompleted = async (taskId, completed) => {
  const taskIdInt = parseInt(taskId);
  const isCompletedBoolValue = isTrue(completed);

  const updateResult = isCompletedBoolValue
    ? await taskRepository.markAsCompleted(taskIdInt)
    : await taskRepository.markAsIncompleted(taskIdInt);


  if (!updateResult) {
    throw new Error("Task not found or failed to update");
  }

  const updatedTask = await taskRepository.findById(taskIdInt);
  if (!updatedTask) {
    throw new Error("Failed to retrieve updated task");
  }

  return updatedTask;
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteTask = async (taskId) => {
  const taskIdInt = parseInt(taskId);
  const result = await taskRepository.delete(taskIdInt);
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Task not found or failed to delete");
  }

  return result.affectedRows > 0;
};
