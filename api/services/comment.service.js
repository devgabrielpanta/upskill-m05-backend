import commentRepository from "../repositories/comment.repository.js";
import { safeTextAgainstInjection } from "../utils/parseDatatypes.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createComment = async (taskId, userId, text) => {
  const safeText = safeTextAgainstInjection(text);
  const taskIdInt = parseInt(taskId);
  const userIdInt = parseInt(userId);

  const result = await commentRepository.create({
    taskId: taskIdInt,
    userId: userIdInt,
    text: safeText,
  });
  if (!result || !("insertId" in result)) {
    throw new Error("Failed to create comment");
  }

  return {
    id: result.insertId,
    taskId: taskIdInt,
    userId: userIdInt,
    text: safeText,
  };
};

// ============================================================
//                          (R)EAD
// ============================================================

export const getAllComments = async () => {
  return await commentRepository.findAll();
};

export const getCommentsByTaskId = async (taskId) => {
  return await commentRepository.findByTaskId(parseInt(taskId));
};

export const getCommentsByUserId = async (userId) => {
  return await commentRepository.findByUserId(parseInt(userId));
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateComment = async (commentId, text) => {
  const safeText = safeTextAgainstInjection(text);
  const commentIdInt = parseInt(commentId);

  // Update the comment in the repository
  const updateResult = await commentRepository.update(
    commentIdInt,
    safeText,
  );
  if (!updateResult) {
    throw new Error("Comment not found or failed to update");
  }

  // Retrieve the updated comment to return it
  const updatedComment = await commentRepository.findById(commentIdInt);
  if (!updatedComment) {
    throw new Error("Failed to retrieve updated comment");
  }

  return updatedComment;
};

// ============================================================
//                          (D)ELETE
// ============================================================

export const deleteComment = async (commentId) => {
  const commentIdInt = parseInt(commentId);
  const result = await commentRepository.delete(commentIdInt);
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Comment not found or failed to delete");
  }

  return result.affectedRows > 0;
};

export const deleteCommentsByTaskId = async (taskId) => {
  const taskIdInt = parseInt(taskId);
  const result = await commentRepository.deleteByTask(taskIdInt);
  if (!result || !("affectedRows" in result)) {
    throw new Error("Comment not found or failed to delete");
  }

  return result.affectedRows > 0;
};

export const deleteCommentsByUserId = async (userId) => {
  const userIdInt = parseInt(userId);
  const result = await commentRepository.deleteByUser(userIdInt);
  if (!result || !("affectedRows" in result)) {
    throw new Error("Comment not found or failed to delete");
  }

  return result.affectedRows > 0;
};