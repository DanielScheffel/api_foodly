
const Order = require("../models/Order");
const Food = require("../models/Food");

// Criar um novo pedido
const createOrder = async (req, res) => {
    try {
        const {
            items,
            deliveryAddress,
            paymentMethod,
            changeFor
        } = req.body;

        // Verifica se o usuário é um cliente
        if (req.user.role !== "customer" || req.user.accountType === "restaurant") {
            return res.status(403).json({
                message: "Somente clientes podem realizar pedidos."
            });
        }

        // Verifica os dados obrigatórios
        if (
            !Array.isArray(items) ||
            items.length === 0 ||
            typeof deliveryAddress !== "string" ||
            !deliveryAddress.trim() ||
            typeof paymentMethod !== "string" ||
            !paymentMethod.trim()
        ) {
            return res.status(400).json({
                message: "Informe os alimentos, endereço de entrega e forma de pagamento."
            });
        }

        const address = deliveryAddress.trim();

        // Verifica a forma de pagamento
        const paymentMethods = ["pix", "credit_card", "cash"];

        if (!paymentMethods.includes(paymentMethod)) {
            return res.status(400).json({
                message: "Forma de pagamento inválida."
            });
        }

        // Busca os alimentos no banco de dados, sem repetir IDs
        const foodIds = [...new Set(items.map(item => item.food))];

        // Verifica se todos os IDs dos alimentos são válidos
        const idsValidos = foodIds.every(id =>
            typeof id === "string" &&
            /^[0-9a-fA-F]{24}$/.test(id)
        );

        if (!idsValidos) {
            return res.status(400).json({
                message: "Um ou mais IDs de alimentos são inválidos."
            });
        }

        const foods = await Food.find({
            _id: { $in: foodIds }
        });

        // Verifica se todos os alimentos existem
        if (foods.length !== foodIds.length) {
            return res.status(404).json({
                message: "Um ou mais alimentos não foram encontrados."
            });
        }

        // Verifica se todos estão disponíveis
        if (foods.some(food => !food.isAvailable)) {
            return res.status(400).json({
                message: "Um ou mais alimentos estão indisponíveis."
            });
        }

        // Verifica se todos pertencem ao mesmo restaurante
        const restaurantId = foods[0].restaurant.toString();

        if (foods.some(food => food.restaurant.toString() !== restaurantId)) {
            return res.status(400).json({
                message: "O pedido deve conter alimentos de apenas um restaurante."
            });
        }

        // Monta os itens, somando as quantidades de alimentos repetidos
        const orderItemsMap = new Map();

        for (const item of items) {
            const food = foods.find(
                food => food._id.toString() === item.food
            );

            const quantity = Number(item.quantity);

            // Verifica se a quantidade é válida
            if (!Number.isInteger(quantity) || quantity <= 0) {
                throw new Error("Quantidade de alimento inválida.");
            }

            const foodId = food._id.toString();

            // Se o alimento já estiver no pedido, soma a quantidade
            if (orderItemsMap.has(foodId)) {
                orderItemsMap.get(foodId).quantity += quantity;
            } else {
                orderItemsMap.set(foodId, {
                    food: food._id,
                    name: food.name,
                    quantity,
                    price: food.price
                });
            }
        }

        // Transforma o Map em array
        const orderItems = Array.from(orderItemsMap.values());

        const total = orderItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        // Valida o troco quando o pagamento for em dinheiro
        let validatedChangeFor;

        if (paymentMethod === "cash" && changeFor !== undefined) {
            validatedChangeFor = Number(changeFor);

            if (
                !Number.isFinite(validatedChangeFor) ||
                validatedChangeFor < total
            ) {
                return res.status(400).json({
                    message: "O valor para troco deve ser maior ou igual ao total do pedido."
                });
            }
        }

        // Cria o pedido
        const order = await Order.create({
            customer: req.user.id,
            restaurant: restaurantId,
            items: orderItems,
            total,
            deliveryAddress: address,
            paymentMethod,
            changeFor: paymentMethod === "cash" ? validatedChangeFor : undefined
        });

        return res.status(201).json({
            message: "Pedido realizado com sucesso!",
            order
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID de alimento inválido."
            });
        }

        if (error.message === "Quantidade de alimento inválida.") {
            return res.status(400).json({
                message: error.message
            });
        }

        console.error("Erro ao criar pedido:", error);

        return res.status(500).json({
            message: "Erro interno ao criar pedido."
        });
    }
};


 
// Listar os pedidos do cliente autenticado
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            customer: req.user.id
        })
            .populate("restaurant", "name category")
            .populate("items.food", "name image")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Pedidos encontrados com sucesso!",
            total: orders.length,
            orders
        });

    } catch (error) {
        console.error("Erro ao buscar pedidos:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar pedidos."
        });
    }
};


 
// Listar os pedidos recebidos pelo restaurante
const getRestaurantOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            restaurant: req.user.id
        })
            .populate("customer", "name email phone")
            .populate("items.food", "name image")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Pedidos do restaurante encontrados com sucesso!",
            total: orders.length,
            orders
        });

    } catch (error) {
        console.error("Erro ao buscar pedidos do restaurante:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar pedidos."
        });
    }
};


 // Atualizar o status de um pedido
const updateOrderStatus = async (req, res) => {
    try {
        const { orderStatus } = req.body;

        const statusPermitidos = [
            "confirmed",
            "preparing",
            "out_for_delivery",
            "delivered",
            "cancelled"
        ];

        if (!statusPermitidos.includes(orderStatus)) {
            return res.status(400).json({
                message: "Status do pedido inválido."
            });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Pedido não encontrado."
            });
        }

        // Verifica se o pedido pertence ao restaurante autenticado
        if (order.restaurant.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Você não pode alterar este pedido."
            });
        }

        order.orderStatus = orderStatus;
        await order.save();

        return res.status(200).json({
            message: "Status do pedido atualizado com sucesso!",
            order
        });

    } catch (error) {
        console.error("Erro ao atualizar pedido:", error);

        return res.status(500).json({
            message: "Erro interno ao atualizar pedido."
        });
    }
};


 // Simular aprovação do pagamento
const approvePayment = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Pedido não encontrado."
            });
        }

        // Verifica se o pedido pertence ao cliente autenticado
        if (order.customer.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Você não pode realizar o pagamento deste pedido."
            });
        }

        // Pagamento em dinheiro não é aprovado antecipadamente
        if (order.paymentMethod === "cash") {
            return res.status(400).json({
                message: "O pagamento em dinheiro será realizado na entrega."
            });
        }

        if (order.paymentStatus === "approved") {
            return res.status(400).json({
                message: "Este pagamento já foi aprovado."
            });
        }

        order.paymentStatus = "approved";
        await order.save();

        return res.status(200).json({
            message: "Pagamento aprovado com sucesso! (Simulação)",
            order
        });

    } catch (error) {
        console.error("Erro ao aprovar pagamento:", error);

        return res.status(500).json({
            message: "Erro interno ao processar pagamento."
        });
    }
};


module.exports = {
    createOrder,
    getMyOrders,
    getRestaurantOrders,
    updateOrderStatus,
    approvePayment
};
