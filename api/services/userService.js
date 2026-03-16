import { validUserData } from "../utils/validations.js";

const userList = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    active: true,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    active: false,
  },
];

export const getUserById = (id) => {
  return userList.find((user) => user.id === parseInt(id)) || null;
};

export const getUsers = () => {
  return userList;
};

export const getUserStats = () => {
  let stats = {
    totalUsers: 0,
    activeUsers: 0,
    activePercentage: 0,
  };

  userList.forEach((user) => {
    stats.totalUsers++;
    if (user.active) {
      stats.activeUsers++;
    }
  });

  if (stats.totalUsers > 0) {
    stats.activePercentage = (stats.activeUsers / stats.totalUsers) * 100;
  }
  return stats;
};

export const createUser = (name, email) => {
  const userData = validUserData(name, email);
  if (!userData) {
    return null;
  }
  const newUser = { id: userList.length + 1, ...userData };
  userList.push(newUser);
  return newUser;
};

export const updateUser = (id, name, email, active) => {
  const { name, email, active } = data;
  const userData = validUserData(name, email, active);
  if (!userData) {
    return null;
  }
  const userIndex = userList.findIndex((user) => user.id === parseInt(id));

  if (userIndex === -1) {
    return null;
  }

  userList[userIndex].name = name;
  userList[userIndex].email = email;
  userList[userIndex].active = active;
  return userList[userIndex];
};

export const toggleActiveUser = (id, active) => {
  const userIndex = userList.findIndex((user) => user.id === parseInt(id));

  if (userIndex === -1) {
    return null;
  }

  userList[userIndex].active = active;
  return userList[userIndex];
};

export const deleteUser = (id) => {
  const userIndex = userList.findIndex((user) => user.id === parseInt(id));

  if (userIndex === -1) {
    return false;
  }

  userList.splice(userIndex, 1);
  return true;
};
