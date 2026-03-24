import { safeTextAgainstInjection } from "../utils/parseDatatypes.js";
import tagRepository from "../repositories/tag.repository.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createTag = async (title, color) => {
  const safeTitle = safeTextAgainstInjection(title);
  const safeColor = safeTextAgainstInjection(color);

  const result = await tagRepository.create({
    title: safeTitle,
    color: safeColor,
  });
  if (!result || !("insertId" in result)) {
    throw new Error("Failed to create tag");
  }

  return {
    id: result.insertId,
    title: safeTitle,
    color: safeColor,
  };
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getAllTags = async () => {
  return await tagRepository.findAll();
};

export const getTagById = async (tagId) => {
  const tagIdInt = parseInt(tagId);
  return await tagRepository.findById(tagIdInt);
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateTag = async (tagId, title, color) => {
  const tagIdInt = parseInt(tagId);
  const safeTitle = safeTextAgainstInjection(title);
  const safeColor = safeTextAgainstInjection(color);

  const result = await tagRepository.update(tagIdInt, {
    title: safeTitle,
    color: safeColor,
  });

  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Failed to update tag");
  }
  return await tagRepository.findById(tagIdInt);
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteTag = async (tagId) => {
  const tagIdInt = parseInt(tagId);
  const result = await tagRepository.delete(tagIdInt);
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Tag not found or failed to delete");
  }

  return result.affectedRows > 0;
};
