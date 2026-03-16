import * as userService from "../services/userService.js";

export const getUsers = async (req, res) => {
  try {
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
  } catch (error) {
    return res.status(500).send({ message: "Error fetching users" });
  }
};

export const getUserStats = (req, res) => {
  try {
    return res.status(200).send(userService.getUserStats());
  } catch (error) {
    return res.status(500).send({ message: "Error fetching user stats" });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const newUser = userService.createUser(name, email);
    if (!newUser) {
      return res.status(400).send({ message: "Invalid user data" });
    }

    return res.status(201).send({ user: newUser });
  } catch (error) {
    return res.status(500).send({ message: "Error creating user" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { name, email, active } = req.body;
    const { id } = req.params;

    const updatedUser = userService.updateUser(id, name, email, active);

    if (!updatedUser) {
      return res.status(404).send({ message: "User not found" });
    }

    return res.status(200).send({ user: updatedUser });
  } catch (error) {
    return res.status(500).send({ message: "Error updating user" });
  }
};

export const toggleActiveUser = async (req, res) => {
  try {
    const { active } = req.body;
    const { id } = req.params;

    const updatedUser = userService.toggleActiveUser(id, active);

    if (!updatedUser) {
      return res.status(404).send({ message: "User not found" });
    }

    return res.status(200).send({ user: updatedUser });
  } catch (error) {
    return res.status(500).send({ message: "Error updating user" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const isDeleted = userService.deleteUser(id);

    if (!isDeleted) {
      return res.status(404).send({ message: "User not found" });
    }

    return res.status(200).send({ message: "User deleted" });
  } catch (error) {
    return res.status(500).send({ message: "Error deleting user" });
  }
};
