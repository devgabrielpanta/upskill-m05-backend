import * as userService from "../services/userService.js";
import * as assignmentService from "../services/assignmentService.js";
import { validUserData } from "../utils/validations.js";

// ===================================================================
//                        System Stats
// ===================================================================
export const getUserStats = (req, res) => {
  try {
    return res.status(200).send(userService.getUserStats());
  } catch (error) {
    return res.status(500).send({ message: "Error fetching user stats" });
  }
};

// ===================================================================
//                        CRUD Controllers
// ===================================================================
export const getUsers = async (req, res) => {
  try {
    let sort = req.query.sort || null;
    let search = req.query.search || null;
    const users = userService.getUsers({ sort, search });

    return res.status(200).send({ users });
  } catch (error) {
    return res.status(500).send({ message: "Error fetching users" });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const userData = validUserData(name, email);
    if (!userData) {
      return res.status(400).send({ message: "Invalid user data" });
    }
    const newUser = userService.createUser(userData);
    return res.status(201).send({ user: newUser });
  } catch (error) {
    return res.status(500).send({ message: "Error creating user" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { name, email, active } = req.body;
    const { id } = req.user; // Get user id from resolved user in middleware

    const userData = validUserData(name, email, active);
    if (!userData) {
      return res.status(400).send({ message: "Invalid user data" });
    }

    const updatedUser = userService.updateUser(id, userData);

    return res.status(200).send({ user: updatedUser });
  } catch (error) {
    return res.status(500).send({ message: "Error updating user" });
  }
};

export const toggleActiveUser = async (req, res) => {
  try {
    const { active } = req.body;
    const { id } = req.user; // Get user id from resolved user in middleware
    if (typeof active !== "boolean") {
      return res.status(400).send({ message: "Invalid active status" });
    }
    const updatedUser = userService.toggleActiveUser(id, active);
    return res.status(200).send({ user: updatedUser });
  } catch (error) {
    return res.status(500).send({ message: "Error updating user" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.user; // Get user id from resolved user in middleware
    userService.deleteUser(id);
    return res.status(200).send({ message: "User deleted" });
  } catch (error) {
    return res.status(500).send({ message: "Error deleting user" });
  }
};
// ===================================================================
//                         User Assignments
// ===================================================================
export const getUserAssignments = (req, res) => {
  try {
    const { id } = req.user; // Get user id from resolved user in middleware
    const assignments = assignmentService.getAssignmentsByUserId(id);
    return res.status(200).send({ assignments });
  } catch (error) {
    return res.status(500).send({ message: "Error fetching user assignments" });
  }
};
