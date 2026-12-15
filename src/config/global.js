// code   -> value sent in the response body (responseCode)
// status -> real HTTP status code
export let RESPONSE = {
  SUCCESS: {
    code: 200,
    status: 200,
    message: "Everything worked as expected",
  },
  UNKNOWN_ERROR: {
    code: 500,
    status: 500,
    message: "Something went wrong",
  },
  ALREADY_EXISTS: {
    code: 202,
    status: 409,
    message: "already exists",
  },
  ACCESS_DENIED: {
    code: 400,
    status: 403,
    message: "Access Denied",
  },
  UNAUTHORIZED: {
    code: 401,
    status: 401,
    message: "Unauthorized",
  },
  INVALID: {
    code: 300,
    status: 400,
    message: "is invalid",
  },
  REQUIRED: {
    code: 204,
    status: 400,
    message: "is required",
  },
  NOT_FOUND: {
    code: 700,
    status: 404,
    message: "not found",
  },
};
