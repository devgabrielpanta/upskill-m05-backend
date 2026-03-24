import assignmentRepository from "../repositories/assignment.repository.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createAssignment = async (taskId, userId) => {
  const taskIdInt = parseInt(taskId);
  const userIdInt = parseInt(userId);
  // Check for existing assignment to prevent duplicates
  const assignment = await assignmentRepository.findByTaskIdAndUserId(
    taskIdInt,
    userIdInt,
  );
  if (Array.isArray(assignment) && assignment.length > 0) {
    throw new Error("Assignment already exists for this task and user");
  }

  const result = await assignmentRepository.create(taskIdInt, userIdInt);
  if (!result || !("insertId" in result)) {
    throw new Error("Failed to create assignment");
  }

  return {
    id: result.insertId,
    taskId: taskIdInt,
    userId: userIdInt,
  };
};

// ============================================================
//                          (R)EAD
// ============================================================

export const getAllAssignments = async () => {
  return await assignmentRepository.findAll();
};

export const getAssignmentsByUserId = async (userId) => {
  const userIdInt = parseInt(userId);
  return await assignmentRepository.findByUserId(userIdInt);
};

export const getAssignmentsByTaskId = async (taskId) => {
  const taskIdInt = parseInt(taskId);
  return await assignmentRepository.findByTaskId(taskIdInt);
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteAssignment = async (assignmentId) => {
  const result = await assignmentRepository.delete(parseInt(assignmentId));
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Assignment not found or failed to delete");
  }

  return result.affectedRows > 0;
};

export const removeUserFromTask = async (taskId, userId) => {
  const taskIdInt = parseInt(taskId);
  const userIdInt = parseInt(userId);
  const result = await assignmentRepository.deleteByUserAndTask(userIdInt, taskIdInt);
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Assignment not found or failed to delete");
  }

  return result.affectedRows > 0;
};

export const deleteAssignmentsByTaskId = async (taskId) => {
  const taskIdInt = parseInt(taskId);
  const result = await assignmentRepository.deleteAllByTask(taskIdInt);
  if (!result || !("affectedRows" in result)) {
    throw new Error("Assignment not found or failed to delete");
  }

  return result.affectedRows > 0;
};

export const deleteAssignmentsByUserId = async (userId) => {
  const userIdInt = parseInt(userId);
  const result = await assignmentRepository.deleteAllByUser(userIdInt);
  if (!result || !("affectedRows" in result)) {
    throw new Error("Assignment not found or failed to delete");
  }

  return result.affectedRows > 0;
};
