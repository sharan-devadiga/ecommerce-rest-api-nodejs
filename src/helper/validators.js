const uuidRegex =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isUuid = (value) =>
  typeof value === "string" && uuidRegex.test(value);

// price must be a number greater than 0
export const isValidPrice = (value) => {
  if (value === undefined || value === null || value === "") return false;
  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0;
};
