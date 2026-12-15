import { test } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import {
  emailRegex,
  passwordRegex,
  phoneRegex,
} from "../src/config/constants.js";
import { RESPONSE } from "../src/config/global.js";
import { send, setErrResMsg } from "../src/helper/responseHelper.js";
import { isUuid, isValidPrice } from "../src/helper/validators.js";
import { authenticate } from "../src/middlewares/authenticate.js";

process.env.SECRET_KEY = "test-secret";

// small fake of the express response object
const fakeRes = () => {
  const res = { statusCode: 200, body: null };
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.send = (body) => {
    res.body = body;
    return res;
  };
  return res;
};

test("email regex", () => {
  assert.ok("user@example.com".match(emailRegex));
  assert.ok(!"user@".match(emailRegex));
  assert.ok(!"not an email".match(emailRegex));
});

test("password regex needs upper, lower, digit and symbol", () => {
  assert.ok("Passw0rd@1".match(passwordRegex));
  assert.ok(!"password".match(passwordRegex));
  assert.ok(!"Passw0rd".match(passwordRegex));
  assert.ok(!"Pa@1".match(passwordRegex));
});

test("phone regex", () => {
  assert.ok("9876543210".match(phoneRegex));
  assert.ok("+919876543210".match(phoneRegex));
  assert.ok(!"1234567890".match(phoneRegex));
});

test("uuid and price validators", () => {
  assert.ok(isUuid("0b0e8c7e-3c5c-4d0a-9d55-0a2f7f6c1c11"));
  assert.ok(!isUuid("123"));
  assert.ok(!isUuid(undefined));
  assert.ok(isValidPrice("499.50"));
  assert.ok(!isValidPrice(0));
  assert.ok(!isValidPrice(-5));
  assert.ok(!isValidPrice("abc"));
  assert.ok(!isValidPrice(""));
});

test("send uses the real HTTP status and keeps the response body format", () => {
  const res = fakeRes();
  send(res, setErrResMsg(RESPONSE.NOT_FOUND, "Product"), {});
  assert.equal(res.statusCode, 404);
  assert.deepEqual(res.body, {
    responseCode: 700,
    responseMessage: "Product not found",
    responseData: {},
  });
});

test("authenticate rejects a missing or bad token", () => {
  let res = fakeRes();
  authenticate({ headers: {} }, res, () => assert.fail("next called"));
  assert.equal(res.statusCode, 401);

  res = fakeRes();
  authenticate({ headers: { authorization: "abc" } }, res, () =>
    assert.fail("next called"),
  );
  assert.equal(res.statusCode, 401);
});

test("authenticate accepts a token with or without Bearer", () => {
  const token = jwt.sign({ user_id: "1", role: 2 }, process.env.SECRET_KEY);

  for (const header of [token, `Bearer ${token}`]) {
    const req = { headers: { authorization: header } };
    let called = false;
    authenticate(req, fakeRes(), () => (called = true));
    assert.ok(called);
    assert.equal(req.user.user_id, "1");
  }
});
