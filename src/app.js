const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const restaurantRoutes = require("./routes/RestaurantRoutes"); 
const foodRoutes = require("./routes/FoodRoutes");
const orderRoutes = require("./routes/OrderRoutes");
const reviewRoutes = require("./routes/ReviewRoutes");
const categoryRoutes = require("./routes/CategoryRoutes");

require("./models/User");
require("./models/Restaurant");
require("./models/Category");
require("./models/Review");
require("./models/Food");
require("./models/Order");

const app = express();

const connectDB = require("./config/database");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");


// Middlewares Globais
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

// Documentação da API com Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/users", userRoutes);
app.use("/restaurants", restaurantRoutes);
app.use("/foods", foodRoutes);
app.use("/orders", orderRoutes);
app.use("/reviews", reviewRoutes);
app.use("/categories", categoryRoutes);

// Middleware global de tratamento de erros
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).json({
        message: err.message || "Erro interno do servidor."
    });
});

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Bem-vindo à API do Delivery Foodly! Acesse /api-docs para ver a documentação da API.",
        status: "online",
        version: "1.0.0"
    });
});

module.exports = app;