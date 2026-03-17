import * as commentService from "../services/commentService.js";
import { createNotification } from "../services/notificationService.js";

// Retorna a lista de todos os comentários.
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

// Retorna a lista de comentários de uma tarefa específica.
export const getCommentsByTaskId = async (req, res) => {
  try {
    const { taskId } = req.params;
    const comments = commentService.getCommentsByTaskId(taskId);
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

// Retorna todos os comentários associados a um utilizador específico.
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

// Cria um novo comentário em uma tarefa. O userId e o texto do comentário devem ser enviados no body da requisição.
export const createComment = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { userId, text } = req.body;
    if (!userId || !text) {
      return res.status(400).send({ message: "Missing userId or text" });
    }
    const newComment = commentService.createComment(taskId, userId, text);
    if (!newComment) {
      return res.status(400).send({ message: "Invalid taskId or userId" });
    }
    // Notificar o usuário que um novo comentário foi adicionado à tarefa
    const notification = createNotification(
      userId,
      `Um novo comentário foi adicionado à tarefa id: ${taskId}!`,
    );
    return res.status(201).send({ comment: newComment, notification });
  } catch (error) {
    return res.status(500).send({ message: "Error creating comment" });
  }
};

// Atualiza o texto de um comentário existente.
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

// Remove o comentário com o id informado.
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
