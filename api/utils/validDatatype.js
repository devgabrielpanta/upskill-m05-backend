export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isString = (value) => {
  return typeof value === "string" && value.trim() !== "";
};

export const isTrue = (isRead) => String(isRead) === "true";

export const isBoolean = (value) => {
  return (
    typeof value === "boolean" ||
    String(value) === "true" ||
    String(value) === "false"
  );
};
