
const Review = require("../models/Review");

// Cadastrar uma avaliação
const createReview = async (req, res) => {
    try {
        const { restaurant, rating, comment } = req.body;

        // Verifica se os campos obrigatórios foram informados
        if (!restaurant || !rating) {
            return res.status(400).json({
                message: "Informe o restaurante e a nota da avaliação."
            });
        }

        // Verifica se a nota está entre 1 e 5
        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                message: "A nota deve ser um número inteiro entre 1 e 5."
            });
        }

        // Cria a avaliação
        const review = await Review.create({
            customer: req.user.id,
            restaurant,
            rating,
            comment
        });

        return res.status(201).json({
            message: "Avaliação cadastrada com sucesso!",
            review
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID do restaurante inválido."
            });
        }

        console.error("Erro ao cadastrar avaliação:", error);

        return res.status(500).json({
            message: "Erro interno ao cadastrar avaliação."
        });
    }
};


 // Listar avaliações de um restaurante
const getRestaurantReviews = async (req, res) => {
    try {
        const reviews = await Review.find({
            restaurant: req.params.restaurantId
        })
            .populate("customer", "name")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Avaliações encontradas com sucesso!",
            total: reviews.length,
            reviews
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID do restaurante inválido."
            });
        }

        console.error("Erro ao buscar avaliações:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar avaliações."
        });
    }
};

module.exports = {
    createReview,
    getRestaurantReviews
};