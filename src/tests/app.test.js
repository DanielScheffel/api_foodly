
const request = require("supertest");
const app = require("../app");

describe("Testes da API Foodly", () => {
  test("GET / deve retornar status 200 e mensagem de boas-vindas", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("online");
    expect(response.body.version).toBe("1.0.0");
  });

  test("GET /rota-inexistente deve retornar status 404", async () => {
  const response = await request(app).get("/rota-inexistente");

  expect(response.status).toBe(404);
});
});
