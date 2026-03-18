import { deleteAssignmentsByUserId } from "./assignmentService.js";
import { deleteCommentsByUserId } from "./commentService.js";
import { deleteNotificationsByUserId } from "./notificationService.js";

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

export const getUsers = (
  params = {
    sort: null,
    search: null,
  },
) => {
  let users = [...userList];
  if (params.search) {
    const searchLower = params.search.toLowerCase();
    users = users.filter((user) =>
      user.name.toLowerCase().includes(searchLower),
    );
  }
  switch (params.sort) {
    case "desc":
      users.sort((a, b) => b.name.localeCompare(a.name));
      break;
    default:
      users.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }
  return users;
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

export const createUser = (userData) => {
  const newUser = { id: userList.length + 1, ...userData };
  userList.push(newUser);
  return newUser;
};

export const updateUser = (id, userData) => {
  const userIndex = userList.findIndex((user) => user.id === parseInt(id)); // User exists since we check it in middleware

  userList[userIndex].name = userData.name;
  userList[userIndex].email = userData.email;
  userList[userIndex].active = userData.active;
  return userList[userIndex];
};

export const toggleActiveUser = (id, active) => {
  const userIndex = userList.findIndex((user) => user.id === parseInt(id)); // User exists since we check it in middleware

  userList[userIndex].active = active;
  return userList[userIndex];
};

export const deleteUser = (id) => {
  const userIndex = userList.findIndex((user) => user.id === parseInt(id)); // User exists since we check it in middleware

  deleteAssignmentsByUserId(id); // ON DELETE CASCADE
  deleteCommentsByUserId(id); // ON DELETE CASCADE
  deleteNotificationsByUserId(id); // ON DELETE CASCADE

  userList.splice(userIndex, 1);
};
