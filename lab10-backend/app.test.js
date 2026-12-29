const request = require("supertest");
const app = require("./app");

test("GET /api/health returns ok", async () => {
  const res = await request(app).get("/api/health");
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ status: "ok" });
});

test("GET /api/todos returns 503 when the database is not connected", async () => {
  const res = await request(app).get("/api/todos");
  expect(res.statusCode).toBe(503);
});
