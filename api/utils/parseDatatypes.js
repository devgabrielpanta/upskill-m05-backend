export const safeTextAgainstInjection = (text) => {
  if (typeof text !== "string") {
    throw new Error("Invalid text - must be a string");
  }
  let sanitizedText = text;
  // Remove tags HTML e caracteres especiais
  sanitizedText = sanitizedText.replace(/<[^>]*>?/gm, "").trim();

  // Remove semicolon e aspas para evitar injeção de SQL
  sanitizedText = sanitizedText.replace(/['";]/g, "");

  return sanitizedText;
};
