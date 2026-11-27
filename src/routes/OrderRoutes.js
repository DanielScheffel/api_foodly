
const express = require("express");
const router = express.Router();

// Controllers
const {
    createOrder,
    getMyOrders,
    getRestaurantOrders,
    updateOrderStatus,
    approvePayment
} = require("../controllers/OrderController");

// Middlewares
const authMiddleware = require("../middlewares/authMiddlewares");
const roleMiddleware = require("../middlewares/roleMiddlewares");


/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Gerenciamento de pedidos
 */

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Criar um novo pedido
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - items
 *               - deliveryAddress
 *               - paymentMethod
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     food:
 *                       type: string
 *                       example: "ID_DO_ALIMENTO"
 *                     quantity:
 *                       type: integer
 *                       example: 2
 *               deliveryAddress:
 *                 type: string
 *                 example: "Rua das Flores, 100"
 *               paymentMethod:
 *                 type: string
 *                 enum: [pix, credit_card, cash]
 *                 example: pix
 *               changeFor:
 *                 type: number
 *                 example: 100
 *     responses:
 *       201:
 *         description: Pedido realizado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Não autenticado
 */
router.post(
    "/",
    authMiddleware,
    roleMiddleware("customer"),
    createOrder
);


/**
 * @swagger
 * /orders/my-orders:
 *   get:
 *     summary: Listar pedidos do cliente autenticado
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Pedidos encontrados com sucesso
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso permitido somente para clientes
 */
router.get(
    "/my-orders",
    authMiddleware,
    roleMiddleware("customer"),
    getMyOrders
);


/**
 * @swagger
 * /orders/restaurant-orders:
 *   get:
 *     summary: Listar pedidos recebidos pelo restaurante autenticado
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Pedidos do restaurante encontrados com sucesso
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso permitido somente para restaurantes
 */
router.get(
    "/restaurant-orders",
    authMiddleware,
    roleMiddleware("restaurant"),
    getRestaurantOrders
);


/**
 * @swagger
 * /orders/{id}/status:
 *   put:
 *     summary: Atualizar o status de um pedido
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do pedido
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderStatus
 *             properties:
 *               orderStatus:
 *                 type: string
 *                 enum:
 *                   - confirmed
 *                   - preparing
 *                   - out_for_delivery
 *                   - delivered
 *                   - cancelled
 *                 example: confirmed
 *     responses:
 *       200:
 *         description: Status atualizado com sucesso
 *       400:
 *         description: Status inválido
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Sem permissão para alterar o pedido
 *       404:
 *         description: Pedido não encontrado
 */
router.put(
    "/:id/status",
    authMiddleware,
    roleMiddleware("restaurant"),
    updateOrderStatus
);


/**
 * @swagger
 * /orders/{id}/payment:
 *   put:
 *     summary: Simular aprovação do pagamento de um pedido
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do pedido
 *     responses:
 *       200:
 *         description: Pagamento aprovado com sucesso
 *       400:
 *         description: Pagamento inválido ou já aprovado
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Sem permissão para pagar este pedido
 *       404:
 *         description: Pedido não encontrado
 */
router.put(
    "/:id/payment",
    authMiddleware,
    roleMiddleware("customer"),
    approvePayment
);

module.exports = router;
