
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddlewares");
const roleMiddleware = require("../middlewares/roleMiddlewares");

// Importar as funções do controller
const {
  registerUser,
  loginUser,
  getMyProfile,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} = require("../controllers/UserController");


/**
 * @swagger
 * /users:
 *   post:
 *     summary: Cadastrar um novo usuário
 *     tags: [Usuários]
 *     description: Cadastra um novo cliente na plataforma Foodly.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - phone
 *             properties:
 *               name:
 *                 type: string
 *                 example: João Silva
 *               email:
 *                 type: string
 *                 example: joao@foodly.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *               phone:
 *                 type: string
 *                 example: "51999999999"
 *               address:
 *                 type: string
 *                 example: Rua das Flores, 100
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso.
 *       400:
 *         description: Campos obrigatórios não preenchidos.
 *       409:
 *         description: E-mail já cadastrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.post("/", registerUser);


/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Realizar login do usuário
 *     tags: [Autenticação]
 *     description: Verifica as credenciais e retorna um token JWT.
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
 *                 example: joao@foodly.com
 *               password:
 *                 type: string
 *                 example: "123456"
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
router.post("/login", loginUser);


/**
 * @swagger
 * /users:
 *   get:
 *     summary: Listar todos os usuários
 *     tags: [Usuários]
 *     description: Retorna todos os usuários cadastrados no Foodly.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuários encontrada com sucesso.
 *       401:
 *         description: Token ausente, inválido ou expirado.
 *       403:
 *         description: Usuário sem permissão de administrador.
 *       500:
 *         description: Erro interno do servidor.
 */
router.get("/", authMiddleware, roleMiddleware("admin"), getUsers);


/**
 * @swagger
 * /users/profile:
 *   get:
 *     summary: Consultar perfil do usuário autenticado
 *     tags: [Autenticação]
 *     description: Retorna os dados do usuário que está autenticado.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil encontrado com sucesso.
 *       401:
 *         description: Token ausente, inválido ou expirado.
 *       404:
 *         description: Usuário não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.get("/profile", authMiddleware, getMyProfile);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Buscar usuário por ID
 *     tags: [Usuários]
 *     description: Busca um usuário específico pelo seu identificador.
 *     security:
 *        - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário cadastrado.
 *         schema:
 *           type: string
 *         example: 673abc123456789
 *     responses:
 *       200:
 *         description: Usuário encontrado com sucesso.
 *       401:
 *         description: Token ausente, inválido ou expirado.
 *       400:
 *         description: ID de usuário inválido.
 *       403:
 *         description: Usuário sem permissão para realizar esta ação.
 *       404:
 *         description: Usuário não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.get("/:id", authMiddleware, getUserById);


/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Atualizar usuário
 *     tags: [Usuários]
 *     description: Atualiza os dados de um usuário cadastrado.
 *     security:
 *        - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário que será atualizado.
 *         schema:
 *           type: string
 *         example: 673abc123456789
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: João Silva Atualizado
 *               email:
 *                 type: string
 *                 example: joao@foodly.com
 *               phone:
 *                 type: string
 *                 example: "51988888888"
 *               address:
 *                 type: string
 *                 example: Avenida Brasil, 200
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso.
 *       400:
 *         description: ID de usuário inválido.
 *       401:
 *          description: Token ausente, inválido ou expirado.
 *       403:
 *          description: Usuário sem permissão para realizar esta ação.
 *       404:
 *         description: Usuário não encontrado.
 *       409:
 *         description: E-mail já utilizado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.put("/:id", authMiddleware, updateUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Excluir usuário
 *     tags: [Usuários]
 *     description: Exclui um usuário cadastrado pelo seu ID.
 *     security:
 *        - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário que será excluído.
 *         schema:
 *           type: string
 *         example: 673abc123456789
 *     responses:
 *       200:
 *         description: Usuário excluído com sucesso.
 *       400:
 *         description: ID de usuário inválido.
 *       401:
 *         description: Token ausente, inválido ou expirado.
 *       403:
 *         description: Usuário sem permissão para realizar esta ação.
 *       404:
 *         description: Usuário não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.delete("/:id", authMiddleware, deleteUser);


module.exports = router;