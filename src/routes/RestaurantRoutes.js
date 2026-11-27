const express = require("express");

const authMiddleware = require("../middlewares/authMiddlewares");
const restaurantAuthMiddleware = require("../middlewares/restaurantAuthMiddlewares");
const restaurantOwnerMiddleware = require("../middlewares/restaurantOwnerMiddlewares");

const { getRestaurants, registerRestaurant, getRestaurantById, updateRestaurant, deleteRestaurant, loginRestaurant } = require("../controllers/RestaurantController");

const router = express.Router();

/**
 * @swagger
 * /restaurants:
 *   post:
 *     summary: Cadastrar um novo restaurante
 *     tags: [Restaurantes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - responsibleName
 *               - email
 *               - password
 *               - phone
 *               - address
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *                 example: Pizzaria Foodly
 *               responsibleName:
 *                 type: string
 *                 example: João Silva
 *               email:
 *                 type: string
 *                 example: pizzaria@foodly.com
 *               password:
 *                 type: string
 *                 example: senha123
 *               phone:
 *                 type: string
 *                 example: "51988887777"
 *               address:
 *                 type: string
 *                 example: Rua das Flores, 200
 *               category:
 *                 type: string
 *                 example: Pizzaria
 *     responses:
 *       201:
 *         description: Restaurante cadastrado com sucesso.
 *       400:
 *         description: Campos obrigatórios não informados.
 *       409:
 *         description: E-mail já cadastrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.post("/", registerRestaurant);

/**
 * @swagger
 * /restaurants:
 *   get:
 *     summary: Listar todos os restaurantes
 *     tags: [Restaurantes]
 *     responses:
 *       200:
 *         description: Restaurantes encontrados com sucesso.
 *       500:
 *         description: Erro interno do servidor.
 */
router.get("/", getRestaurants);

/**
 * @swagger
 * /restaurants/login:
 *   post:
 *     summary: Realizar login do restaurante
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: pizzaria@foodly.com
 *               password:
 *                 type: string
 *                 example: senha123
 *     responses:
 *       200:
 *         description: Login realizado com sucesso.
 *       400:
 *         description: E-mail ou senha não informados.
 *       401:
 *         description: E-mail ou senha incorretos.
 *       500:
 *         description: Erro interno do servidor.
 */
router.post("/login", loginRestaurant);

/**
 * @swagger
 * /restaurants/{id}:
 *   get:
 *     summary: Buscar um restaurante pelo ID
 *     tags: [Restaurantes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do restaurante
 *     responses:
 *       200:
 *         description: Restaurante encontrado com sucesso.
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Restaurante não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.get("/:id", getRestaurantById);

/**
 * @swagger
 * /restaurants/{id}:
 *   put:
 *     summary: Atualizar um restaurante
 *     tags: [Restaurantes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do restaurante
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Pizzaria Foodly Atualizada
 *               responsibleName:
 *                 type: string
 *                 example: Carlos Oliveira
 *               email:
 *                 type: string
 *                 example: novo@foodly.com
 *               phone:
 *                 type: string
 *                 example: "51977776666"
 *               address:
 *                 type: string
 *                 example: Rua Nova, 300
 *               category:
 *                 type: string
 *                 example: Pizzaria
 *               description:
 *                 type: string
 *                 example: As melhores pizzas da região.
 *               image:
 *                 type: string
 *                 example: https://exemplo.com/pizza.jpg
 *     responses:
 *       200:
 *         description: Restaurante atualizado com sucesso.
 *       400:
 *         description: ID inválido.
 *       401:
 *         description: Token ausente, inválido ou expirado.
 *       403:
 *         description: Usuário sem permissão para atualizar este restaurante.
 *       404:
 *         description: Restaurante não encontrado.
 *       409:
 *         description: E-mail já cadastrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.put("/:id", authMiddleware, restaurantAuthMiddleware, restaurantOwnerMiddleware, updateRestaurant);


/**
 * @swagger
 * /restaurants/{id}:
 *   delete:
 *     summary: Excluir um restaurante
 *     tags: [Restaurantes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do restaurante
 *     responses:
 *       200:
 *         description: Restaurante excluído com sucesso.
 *       400:
 *         description: ID inválido.
 *       401:
 *         description: Token ausente, inválido ou expirado.
 *       403:
 *         description: Usuário sem permissão para excluir este restaurante.
 *       404:
 *         description: Restaurante não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.delete("/:id", authMiddleware, restaurantAuthMiddleware, restaurantOwnerMiddleware, deleteRestaurant);

module.exports = router;
