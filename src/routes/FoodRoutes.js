
const express = require("express");
const router = express.Router();

// Importa as funções do controller
const {
    registerFood,
    getFoods,
    getFoodById,
    updateFood,
    deleteFood
} = require("../controllers/FoodController");

// Importa os middlewares de autenticação
const authMiddleware = require("../middlewares/authMiddlewares");
const restaurantAuthMiddleware = require("../middlewares/restaurantAuthMiddlewares");


/**
 * @swagger
 * /foods:
 *   get:
 *     summary: Listar todos os alimentos
 *     tags: [Alimentos]
 *     responses:
 *       200:
 *         description: Lista de alimentos encontrada com sucesso.
 *       500:
 *         description: Erro interno do servidor.
 */
router.get("/", getFoods);


/**
 * @swagger
 * /foods:
 *   post:
 *     summary: Cadastrar um alimento
 *     tags: [Alimentos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *                 example: Pizza de Calabresa
 *               description:
 *                 type: string
 *                 example: Pizza grande de calabresa com queijo.
 *               price:
 *                 type: number
 *                 example: 49.90
 *               image:
 *                 type: string
 *                 example: https://exemplo.com/pizza.jpg
 *               category:
 *                 type: string
 *                 example: Pizzas
 *     responses:
 *       201:
 *         description: Alimento cadastrado com sucesso.
 *       400:
 *         description: Dados inválidos.
 *       401:
 *         description: Token não informado ou inválido.
 *       403:
 *         description: Acesso permitido somente para restaurantes.
 *       500:
 *         description: Erro interno do servidor.
 */
router.post(
    "/",
    authMiddleware,
    restaurantAuthMiddleware,
    registerFood
);


/**
 * @swagger
 * /foods/{id}:
 *   get:
 *     summary: Buscar um alimento pelo ID
 *     tags: [Alimentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do alimento
 *     responses:
 *       200:
 *         description: Alimento encontrado com sucesso.
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Alimento não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.get("/:id", getFoodById);


/**
 * @swagger
 * /foods/{id}:
 *   put:
 *     summary: Atualizar um alimento
 *     tags: [Alimentos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do alimento
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Pizza de Calabresa Especial
 *               description:
 *                 type: string
 *                 example: Pizza grande com calabresa e queijo.
 *               price:
 *                 type: number
 *                 example: 54.90
 *               image:
 *                 type: string
 *                 example: https://exemplo.com/pizza.jpg
 *               category:
 *                 type: string
 *                 example: Pizzas
 *               isAvailable:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Alimento atualizado com sucesso.
 *       400:
 *         description: ID ou preço inválido.
 *       401:
 *         description: Token não informado ou inválido.
 *       403:
 *         description: Acesso não permitido.
 *       404:
 *         description: Alimento não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.put(
    "/:id",
    authMiddleware,
    restaurantAuthMiddleware,
    updateFood
);


/**
 * @swagger
 * /foods/{id}:
 *   delete:
 *     summary: Excluir um alimento
 *     tags: [Alimentos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do alimento
 *     responses:
 *       200:
 *         description: Alimento excluído com sucesso.
 *       400:
 *         description: ID inválido.
 *       401:
 *         description: Token não informado ou inválido.
 *       403:
 *         description: Acesso não permitido.
 *       404:
 *         description: Alimento não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.delete(
    "/:id",
    authMiddleware,
    restaurantAuthMiddleware,
    deleteFood
);

module.exports = router;
