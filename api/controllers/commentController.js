import * as commentService from "../services/commentService.js";
import { createNotification } from "../services/notificationService.js";

export const getComments = async (req, res) => {
  try {
    const comments = commentService.getAllComments();
    if (comments.length === 0) {
      return res.status(404).send({ message: "No comments found" });
    }
    return res.status(200).send({ comments });
  } catch (error) {
    return res.status(500).send({ message: "Error fetching comments" });
  }
};

export const getCommentsByTaskId = async (req, res) => {
  try {
    const { id } = req.params;
    const comments = commentService.getCommentsByTaskId(id);
    if (comments.length === 0) {
      return res
        .status(404)
        .send({ message: "No comments found for this task" });
    }
    return res.status(200).send({ comments });
  } catch (error) {
    return res
      .status(500)
      .send({ message: "Error fetching comments for this task" });
  }
};

export const getCommentsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const comments = commentService.getCommentsByUserId(userId);
    if (comments.length === 0) {
      return res
        .status(404)
        .send({ message: "No comments found for this user" });
    }
    return res.status(200).send({ comments });
  } catch (error) {
    return res
      .status(500)
      .send({ message: "Error fetching comments for this user" });
  }
};

export const createComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    const userId = req.user.id; // Middleware resolveUser validate e attach user to req

    if (!userId || !text) {
      return res.status(400).send({ message: "Missing userId or text" });
    }
    const newComment = commentService.createComment(id, userId, text);
    if (!newComment) {
      return res.status(400).send({ message: "Invalid taskId or userId" });
    }
    // Notificar o usuário que um novo comentário foi adicionado à tarefa
    const notification = createNotification(
      userId,
      `Um novo comentário foi adicionado à tarefa id: ${id}!`,
    );
    return res.status(201).send({ comment: newComment, notification });
  } catch (error) {
    return res.status(500).send({ message: "Error creating comment" });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    if (!text) {
      return res.status(400).send({ message: "Missing text" });
    }
    const updatedComment = commentService.updateComment(id, text);
    if (!updatedComment) {
      return res.status(404).send({ message: "Comment not found" });
    }
    return res.status(200).send({ comment: updatedComment });
  } catch (error) {
    return res.status(500).send({ message: "Error updating comment" });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = commentService.deleteComment(id);
    if (!deleted) {
      return res.status(404).send({ message: "Comment not found" });
    }
    return res.status(200).send({ message: "Comment deleted successfully" });
  } catch (error) {
    return res.status(500).send({ message: "Error deleting comment" });
  }
};
