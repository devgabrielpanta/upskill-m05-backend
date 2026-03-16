const userList = [];

export const getUsers = () => {
  return userList;
};

export const createUser = (name, email) => {
  const newUser = { id: userList.length + 1, name, email };
  userList.push(newUser);
  return newUser;
};

export const updateUser = (id, name, email) => {
  const userIndex = userList.findIndex((user) => user.id === parseInt(id));

  if (userIndex === -1) {
    return null;
  }

  userList[userIndex].name = name;
  userList[userIndex].email = email;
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
