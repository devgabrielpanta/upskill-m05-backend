import * as userService from "../services/userService.js";
import { validUserData } from "../utils/validations.js";

export const getUsers = (req, res) => {
  const users = userService.getUsers();
  const { sort, search } = req.query;

  if (sort === "asc") {
    users.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "desc") {
    users.sort((a, b) => b.name.localeCompare(a.name));
  }

  if (search) {
    const searchLower = search.toLowerCase();
    users = users.filter((user) =>
      user.name.toLowerCase().includes(searchLower),
    );
  }

  return res.status(200).send({ users });
};

export const getUserStats = (req, res) => {
  return res.status(200).send(userService.getUserStats());
};

export const createUser = async (req, res) => {
  const { name, email } = req.body;
  const userData = validUserData(name, email);
  if (!userData) {
    return res.status(400).send({ message: "Invalid user data" });
  }
  const newUser = userService.createUser(userData);

  return res.status(201).send({ user: newUser });
};

export const updateUser = async (req, res) => {
  const { name, email, active } = req.body;
  const { id } = req.params;

  const userData = validUserData(name, email, active);
  if (!userData) {
    return res.status(400).send({ message: "Invalid user data" });
  }

  const updatedUser = userService.updateUser(id, userData);

  if (!updatedUser) {
    return res.status(404).send({ message: "User not found" });
  }

  return res.status(200).send({ user: updatedUser });
};

export const toggleActiveUser = async (req, res) => {
  const { active } = req.body;
  const { id } = req.params;

  const updatedUser = userService.toggleActiveUser(id, active);

  if (!updatedUser) {
    return res.status(404).send({ message: "User not found" });
  }

  return res.status(200).send({ user: updatedUser });
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;

  const isDeleted = userService.deleteUser(id);

  if (!isDeleted) {
    return res.status(404).send({ message: "User not found" });
  }

  return res.status(200).send({ message: "User deleted" });
};
