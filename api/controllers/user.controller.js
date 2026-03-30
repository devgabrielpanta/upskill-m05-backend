import * as userService from "../services/user.service.js";
import { validUserData } from "../utils/validations.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    const userData = validUserData(name, email);
    if (!userData) {
      return res.status(400).json({ message: "Invalid user data" });
    }

    const newUser = await userService.createUser(userData.name, userData.email);
    const newUserData = await userService.getUserById(newUser.id);

    return res.status(201).json({ user: newUserData });
  } catch (error) {
    console.log("Error creating user:", error);
    return res.status(500).json({ message: "Error creating user" });
  }
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getUserStats = async (req, res) => {
  try {
    const stats = await userService.getUserStats();
    if (!stats) {
      return res.status(404).json({ message: "No user stats found" });
    }

    return res.status(200).json({ stats });
  } catch (error) {
    console.log("Error fetching user stats:", error);
    return res.status(500).json({ message: "Error fetching user stats" });
  }
};

export const getUsers = async (req, res) => {
  try {
    const { sort, search } = req.query;
    const params = {
      sort: sort || null,
      search: search || null
    };

    const users = await userService.getUsers(params);
    if(Array.isArray(users) && users.length === 0) {
      return res.status(200).json({ users: [] });
    }

    return res.status(200).json({ users });
  } catch (error) {
    console.log("Error fetching users:", error);
    return res.status(500).json({ message: "Error fetching users" });
  }
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const updateUser = async (req, res) => {
  try {
    const { name, email} = req.body;
    const { userId } = req.user;

    const userData = validUserData(name, email);
    if (!userData) {
      return res.status(400).json({ message: "Invalid user data" });
    }

    const updatedUser = await userService.updateUser(userId, userData.name, userData.email);

    return res.status(200).json({ user: updatedUser });
  } catch (error) {
    console.log("Error updating user:", error);
    return res.status(500).json({ message: "Error updating user" });
  }
};

export const toggleActiveUser = async (req, res) => {
  try {
    const { active } = req.body;
    const { userId } = req.user;
    if (typeof active !== "boolean") {
      return res.status(400).json({ message: "Invalid active status" });
    }

    const updatedUser = await userService.toggleActiveUser(userId, active);
    return res.status(200).json({ user: updatedUser });
  } catch (error) {
    console.log("Error updating user active status:", error);
    return res.status(500).json({ message: "Error updating user" });
  }
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.user;

    const deleted = await userService.deleteUser(userId);
    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User deleted" });
  } catch (error) {
    console.log("Error deleting user:", error);
    return res.status(500).json({ message: "Error deleting user" });
  }
};
