export const send = (res, responseData, data = {}) => {
  const { code, message, status = 200 } = responseData;
  return res.status(status).send({
    responseCode: code,
    responseMessage: message,
    responseData: data,
  });
};

export const setErrResMsg = (res, parameter) => {
  return {
    ...res,
    message: `${parameter} ${res.message}`,
  };
};
