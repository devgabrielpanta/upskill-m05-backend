import { getTaskById } from "./taskService.js";
import { getUserById } from "./userService.js";

let commentList = [
  { id: 1, taskId: 1, userId: 1, text: "Vou começar essa tarefa" },
  { id: 2, taskId: 1, userId: 1, text: "Terminei essa tarefa" },
];

export const getAllComments = () => {
  return commentList;
};

export const getCommentsByTaskId = (taskId) => {
  return commentList.filter((comment) => comment.taskId === parseInt(taskId));
};

export const getCommentsByUserId = (userId) => {
  return commentList.filter((comment) => comment.userId === parseInt(userId));
};

export const createComment = (taskId, userId, text) => {
  const taskIdInt = parseInt(taskId);
  const userIdInt = parseInt(userId);
  const taskExists = getTaskById(taskIdInt) !== undefined;
  const userExists = getUserById(userIdInt) !== undefined;

  if (!taskExists || !userExists) {
    return null;
  }

  const newComment = {
    id: commentList.length + 1,
    taskId: taskIdInt,
    userId: userIdInt,
    text,
  };
  commentList.push(newComment);
  return newComment;
};

export const updateComment = (id, text) => {
  let index = null;
  commentList.forEach((comment, i) => {
    if (comment.id === parseInt(id)) {
      index = i;
      commentList[index].text = text;
    }
  });

  if (index === null) return null;

  return commentList[index];
};

export const deleteComment = (id) => {
  const index = commentList.findIndex((comment) => comment.id === parseInt(id));
  if (index === -1) {
    return false;
  }
  commentList.splice(index, 1);
  return true;
};

export const deleteCommentsByTaskId = (taskId) => {
  commentList = commentList.filter(
    (comment) => comment.taskId !== parseInt(taskId),
  );
};

export const deleteCommentsByUserId = (userId) => {
  commentList = commentList.filter(
    (comment) => comment.userId !== parseInt(userId),
  );
};