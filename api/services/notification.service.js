import notificationRepository from "../repositories/notification.repository.js";
import { safeTextAgainstInjection } from "../utils/parseDatatypes.js";
import { isTrue } from "../utils/validDatatype.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const createNotification = async (userId, message) => {
  const safeMessage = safeTextAgainstInjection(message);
  const userIdInt = parseInt(userId);

  const result = await notificationRepository.create(userIdInt, safeMessage);
  if (!result || !("insertId" in result)) {
    throw new Error("Failed to create notification");
  }

  return {
    id: result.insertId,
    userId: userIdInt,
    message: safeMessage,
  };
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getAllNotifications = async () => {
  return await notificationRepository.findAll();
};

export const getNotificationsByUserId = async (userId) => {
  const userIdInt = parseInt(userId);
  return await notificationRepository.findAllByUserId(userIdInt);
};

// ============================================================
//                          (U)PDATE
// ============================================================
export const markNotificationAsRead = async (notificationId, isRead) => {
  const isReadBoolValue = isTrue(isRead); // Converte a string para booleano verificando se é true
  const notificationIdInt = parseInt(notificationId);

  let result;
  if (isReadBoolValue) {
    result = await notificationRepository.markAsRead(notificationIdInt);
  } else {
    result = await notificationRepository.markAsUnread(notificationIdInt);
  }
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Notification not found or failed to update");
  }

  const data = await notificationRepository.findById(notificationIdInt);
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Failed to retrieve updated notification");
  }

  return data[0];
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteNotification = async (notificationId) => {
  const notificationIdInt = parseInt(notificationId);
  const result = await notificationRepository.delete(notificationIdInt);
  if (!result || !("affectedRows" in result) || result.affectedRows === 0) {
    throw new Error("Notification not found or failed to delete");
  }

  return result.affectedRows > 0;
};
