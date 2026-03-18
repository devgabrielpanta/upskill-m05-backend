import { removeTagFromAllTasks } from "./taskService.js";

let tagList = [
  { id: 1, title: "Urgente", color: "red" },
  { id: 2, title: "Importante", color: "blue" },
];

export const getAllTags = () => {
  return tagList;
};

export const getTagById = (tagId) => {
  return tagList.find((tag) => tag.id === parseInt(tagId));
};

export const createTag = (title, color) => {
  const newTag = { id: tagList.length + 1, title, color };
  tagList.push(newTag);
  return newTag;
};

export const updateTag = (tagId, title, color) => {
  const index = tagList.findIndex((tag) => tag.id === parseInt(tagId));
  if (index === -1) {
    return null;
  }
  tagList[index] = { ...tagList[index], title, color };
  return tagList[index];
};

export const deleteTag = (tagId) => {
  const index = tagList.findIndex((tag) => tag.id === parseInt(tagId));
  if (index === -1) {
    return false;
  }
  // Ao deletar uma tag, remover também todas as associações dessa tag no array de tarefas.
  removeTagFromAllTasks(tagId);
  tagList.splice(index, 1);
  return true;
};
