import * as userService from "../services/userService.js";

export const getUsers = (req, res) => {
  const users = userService.getUsers();
  return res.status(200).send({ users });
};

export const createUser = async (req, res) => {
  const { name, email } = req.body;
  const newUser = userService.createUser(name, email);

  return res.status(201).send({ user: newUser });
};

export const updateUser = async (req, res) => {
  const { name, email } = req.body;
  const { id } = req.params;

  const updatedUser = userService.updateUser(id, name, email);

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
