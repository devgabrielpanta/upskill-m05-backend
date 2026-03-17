import * as notificationService from "../services/notificationService.js";

// Retorna a lista de todas as notificações criadas no sistema.
export const getNotifications = async (req, res) => {
  try {
    const notifications = notificationService.getAllNotifications();
    if (notifications.length === 0) {
      return res.status(404).send({ message: "No notifications found" });
    }
    return res.status(200).send({ notifications });
  } catch (error) {
    return res.status(500).send({ message: "Error fetching notifications" });
  }
};

// Retorna a lista de todas as notificações de um usuário.
export const getNotificationsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const notifications = notificationService.getNotificationsByUserId(userId);
    if (notifications.length === 0) {
      return res
        .status(404)
        .send({ message: "No notifications found for this user" });
    }
    return res.status(200).send({ notifications });
  } catch (error) {
    return res
      .status(500)
      .send({ message: "Error fetching notifications for this user" });
  }
};

// Atualiza os dados de uma notificação existente (ex: marcar como lida enviando { "read": true }).
export const updateNotification = async (req, res) => {
  try {
    const { read } = req.body;
    const { id } = req.params;
    const updatedNotification = notificationService.markNotificationAsRead(
      id,
      read,
    );
    if (!updatedNotification) {
      return res.status(404).send({ message: "Notification not found" });
    }
    return res.status(200).send({ notification: updatedNotification });
  } catch (error) {
    return res.status(500).send({ message: "Error updating notification" });
  }
};

// Remove a notificação com o id informado.
export const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const isDeleted = notificationService.deleteNotification(id);
    if (!isDeleted) {
      return res.status(404).send({ message: "Notification not found" });
    }
    return res
      .status(200)
      .send({ message: "Notification deleted successfully" });
  } catch (error) {
    return res.status(500).send({ message: "Error deleting notification" });
  }
};
