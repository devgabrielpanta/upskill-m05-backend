let notificationList = [
  { id: 1, userId: 1, message: "Tarefa 1 foi atualizada", read: false },
  { id: 2, userId: 2, message: "Tarefa 2 foi concluída", read: false },
];

export const getAllNotifications = () => {
  return notificationList;
};

export const getNotificationsByUserId = (userId) => {
  return notificationList.filter(
    (notification) => notification.userId === parseInt(userId),
  );
};

export const markNotificationAsRead = (notificationId, read) => {
  const index = notificationList.findIndex(
    (n) => n.id === parseInt(notificationId),
  );
  if (index === -1) {
    return null;
  }
  notificationList[index].read = read;
  return notificationList[index];
};

export const createNotification = (userId, message) => {
  const newNotification = {
    id: notificationList.length + 1,
    userId: parseInt(userId),
    message,
    read: false,
  };
  notificationList.push(newNotification);
  return newNotification;
};

export const deleteNotification = (notificationId) => {
  const index = notificationList.findIndex(
    (n) => n.id === parseInt(notificationId),
  );
  if (index === -1) {
    return false;
  }
  notificationList.splice(index, 1);
  return true;
};

export const deleteNotificationsByUserId = (userId) => {
  notificationList = notificationList.filter(
    (notification) => notification.userId !== parseInt(userId),
  );
};