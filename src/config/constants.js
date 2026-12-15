export const emailRegex =
  /^[a-z0-9!#$%&'*+\/=?^_`{|}~.-]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$/i;
export const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,64}$/;

export const phoneRegex = /^(\+91|\+91\-|0)?[789]\d{9}$/;

export const ROLE = {
  ADMIN: 1,
  CUSTOMER: 2,
};

export const STATUS = {
  ACTIVE: 1,
  INACTIVE: 2,
};

export const ORDER_STATUS = {
  PENDING: 1,
  CONFIRMED: 2,
  SHIPPED: 3,
  DELIVERED: 4,
  CANCELLED: 5,
};
