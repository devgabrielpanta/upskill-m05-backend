import { isString, isValidEmail, isBoolean } from "./validDatatype.js";

export const validUserData = (name, email, active = true) => {
  if (!isString(name) || !isValidEmail(email) || !isBoolean(active)) {
    return false;
  } else {
    return { name, email, active };
  }
};
