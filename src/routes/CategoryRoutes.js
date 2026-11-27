
const express = require("express");
const router = express.Router();

// Controllers
const {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} = require("../controllers/CategoryController");

// Middlewares
const authMiddleware = require("../middlewares/authMiddlewares");
const roleMiddleware = require("../middlewares/roleMiddlewares");

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Cadastrar uma nova categoria
 *     tags: [Categories]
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
 *               - type
 *             properties:
 *               name:
 *                 type: string
 *                 example: Pizzas
 *               description:
 *                 type: string
 *                 example: Categoria de pizzas
 *               image:
 *                 type: string
 *                 example: https://exemplo.com/pizzas.jpg
 *               type:
 *                 type: string
 *                 enum: [food, restaurant]
 *                 example: food
 *     responses:
 *       201:
 *         description: Categoria cadastrada com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Não autorizado
 *       403:
 *         description: Sem permissão de administrador
 */
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    createCategory
);

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Listar todas as categorias
 *     tags: [Categories]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [food, restaurant]
 *         description: Filtrar por tipo de categoria
 *     responses:
 *       200:
 *         description: Lista de categorias retornada com sucesso
 *       400:
 *         description: Tipo de categoria inválido
 */
router.get("/", getCategories);

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Buscar categoria pelo ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID da categoria
 *     responses:
 *       200:
 *         description: Categoria encontrada com sucesso
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Categoria não encontrada
 */
router.get("/:id", getCategoryById);

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Atualizar uma categoria
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID da categoria
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Pizzas especiais
 *               description:
 *                 type: string
 *                 example: Categoria de pizzas especiais
 *               image:
 *                 type: string
 *                 example: https://exemplo.com/pizzas.jpg
 *               type:
 *                 type: string
 *                 enum: [food, restaurant]
 *                 example: food
 *               isActive:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Categoria atualizada com sucesso
 *       400:
 *         description: Dados ou ID inválidos
 *       401:
 *         description: Não autorizado
 *       403:
 *         description: Sem permissão de administrador
 *       404:
 *         description: Categoria não encontrada
 */
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateCategory
);

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Excluir uma categoria
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID da categoria
 *     responses:
 *       200:
 *         description: Categoria excluída com sucesso
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Não autorizado
 *       403:
 *         description: Sem permissão de administrador
 *       404:
 *         description: Categoria não encontrada
 */
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteCategory
);

module.exports = router;
