
const express = require("express");
const router = express.Router();

// Controllers
const {
    createReview,
    getRestaurantReviews
} = require("../controllers/ReviewController");

// Middlewares
const authMiddleware = require("../middlewares/authMiddlewares");
const roleMiddleware = require("../middlewares/roleMiddlewares");


/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: Avaliações dos restaurantes
 */

/**
 * @swagger
 * /reviews:
 *   post:
 *     summary: Cadastrar uma avaliação
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - restaurant
 *               - rating
 *             properties:
 *               restaurant:
 *                 type: string
 *                 example: "ID_DO_RESTAURANTE"
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *               comment:
 *                 type: string
 *                 example: "Comida excelente e entrega rápida!"
 *     responses:
 *       201:
 *         description: Avaliação cadastrada com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Não autenticado
 */
router.post(
    "/",
    authMiddleware,
    roleMiddleware("customer"),
    createReview
);


/**
 * @swagger
 * /reviews/restaurant/{restaurantId}:
 *   get:
 *     summary: Listar avaliações de um restaurante
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: restaurantId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do restaurante
 *     responses:
 *       200:
 *         description: Avaliações encontradas com sucesso
 *       400:
 *         description: ID do restaurante inválido
 */
router.get(
    "/restaurant/:restaurantId",
    getRestaurantReviews
);

module.exports = router;
