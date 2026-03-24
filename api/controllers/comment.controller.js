import * as commentService from "../services/comment.service.js";
import * as notificationService from "../services/notification.service.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createComment = async (req, res) => {
  try {
    const { taskId, userId } = req.params;
    const { text } = req.body;

    if (!userId || !text) {
      return res.status(400).json({ message: "Missing userId or text" });
    }

    const newComment = await commentService.createComment(taskId, userId, text);
    const notification = await notificationService.createNotification(
      userId,
      `Um novo comentário foi adicionado à tarefa id: ${taskId}!`,
    );

    return res.status(201).json({ comment: newComment, notification });
  } catch (error) {
    console.error("Error creating comment:", error);
    return res.status(500).json({ message: "Error creating comment" });
  }
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getComments = async (req, res) => {
  try {
    const comments = await commentService.getAllComments();
    if (Array.isArray(comments) && comments.length === 0) {
      return res.status(200).json({ comments: [] });
    }

    return res.status(200).json({ comments });
  } catch (error) {
    console.error("Error fetching comments:", error);
    return res.status(500).json({ message: "Error fetching comments" });
  }
};

export const getCommentsByTaskId = async (req, res) => {
  try {
    const { taskId } = req.params;
    const comments = await commentService.getCommentsByTaskId(taskId);
    if (Array.isArray(comments) && comments.length === 0) {
      return res.status(200).json({ comments: [] });
    }

    return res.status(200).json({ comments });
  } catch (error) {
    console.error("Error fetching comments for this task:", error);
    return res
      .status(500)
      .json({ message: "Error fetching comments for this task" });
  }
};

export const getCommentsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const comments = await commentService.getCommentsByUserId(userId);
    if (Array.isArray(comments) && comments.length === 0) {
      return res.status(200).json({ comments: [] });
    }

    return res.status(200).json({ comments });
  } catch (error) {
    console.error("Error fetching comments for this user:", error);
    return res
      .status(500)
      .json({ message: "Error fetching comments for this user" });
  }
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { text } = req.body;

    if (!text || !commentId) {
      return res.status(400).json({ message: "Missing text or commentId" });
    }

    const updatedComment = await commentService.updateComment(commentId, text);

    return res.status(200).json({ comment: updatedComment });
  } catch (error) {
    console.error("Error updating comment:", error);
    return res.status(500).json({ message: "Error updating comment" });
  }
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;

    const deleted = await commentService.deleteComment(commentId);
    if (!deleted) {
      return res.status(404).json({ message: "Comment not found" });
    }
    
    return res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Error deleting comment:", error);
    return res.status(500).json({ message: "Error deleting comment" });
  }
};
