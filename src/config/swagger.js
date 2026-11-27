
const swaggerJsdoc = require("swagger-jsdoc");

// Configurações da documentação da API
const options = {
  definition: {
  openapi: "3.0.0",

  info: {
    title: "Foodly API",
    version: "1.0.0",
    description: "Documentação da API do sistema Foodly - Delivery de Comida"
  },

  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local"
    }
  ],

  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Informe o token JWT recebido no login."
      }
    }
  }
},

  // Arquivos onde ficarão as descrições das rotas
  apis: ["./src/routes/*.js"]
};

// Gerar documentação
const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
