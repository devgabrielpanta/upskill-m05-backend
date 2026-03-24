import userRepository from "../repositories/user.repository.js";
import { isTrue } from "../utils/validDatatype.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createUser = async (name, email) => {
  const result = await userRepository.create(name, email);
  if (!result || !("insertId" in result)) {
    throw new Error("Failed to create user");
  }

  return {
    id: result.insertId,
    name,
    email,
  };
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getUserById = async (userId) => {
  const user = await userRepository.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

export const getUsers = async (
  params = {
    sort: null,
    search: null,
  },
) => {
  return await userRepository.findAll(params);
};

export const getUserStats = async () => {
  return await userRepository.getStats();
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateUser = async (userId, name, email) => {
  const userIdInt = parseInt(userId);
  const result = await userRepository.update(userIdInt, name, email);
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Failed to update user");
  }

  // Retrieve the updated user to return it
  const updatedUser = await userRepository.findById(userIdInt);
  if (!updatedUser) {
    throw new Error("Failed to retrieve updated user");
  }

  return updatedUser;
};

export const toggleActiveUser = async (userId, active) => {
  const userIdInt = parseInt(userId);
  const isActiveBoolValue = isTrue(active); // Converte a string para booleano verificando se é true
  const result = isActiveBoolValue
    ? await userRepository.setAsActive(userIdInt)
    : await userRepository.setAsUnactive(userIdInt);

  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Failed to update user");
  }

  // Retrieve the updated user to return it
  const updatedUser = await userRepository.findById(userIdInt);
  if (!updatedUser) {
    throw new Error("Failed to retrieve updated user");
  }

  return updatedUser;
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteUser = async (userId) => {
  const userIdInt = parseInt(userId);
  const result = await userRepository.delete(userIdInt);
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("User not found or failed to delete");
  }

  return result.affectedRows > 0;
};
