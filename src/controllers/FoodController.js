
const Food = require("../models/Food");

// Cadastrar um alimento no cardápio
const registerFood = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            image,
            category
        } = req.body;

        // Verifica se os campos obrigatórios foram informados
        if (!name || !description || price === undefined || !category) {
            return res.status(400).json({
                message: "Informe o nome, descrição, preço e categoria do alimento."
            });
        }

        // Verifica se o preço é válido
        if (Number(price) < 0 || isNaN(Number(price))) {
            return res.status(400).json({
                message: "Informe um preço válido."
            });
        }

        // Cria o alimento vinculado ao restaurante autenticado
        const food = await Food.create({
            name,
            description,
            price: Number(price),
            image,
            category,
            restaurant: req.user.id
        });

        return res.status(201).json({
            message: "Alimento cadastrado com sucesso!",
            food
        });

    } catch (error) {
        console.error("Erro ao cadastrar alimento:", error);

        return res.status(500).json({
            message: "Erro interno ao cadastrar alimento."
        });
    }
};


 
// Listar todos os alimentos
const getFoods = async (req, res) => {
    try {
        const foods = await Food.find()
            .populate("restaurant", "name category");

        return res.status(200).json({
            message: "Alimentos encontrados com sucesso!",
            total: foods.length,
            foods
        });

    } catch (error) {
        console.error("Erro ao buscar alimentos:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar alimentos."
        });
    }
};


 
// Buscar um alimento pelo ID
const getFoodById = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id)
            .populate("restaurant", "name category");

        // Verifica se o alimento existe
        if (!food) {
            return res.status(404).json({
                message: "Alimento não encontrado."
            });
        }

        return res.status(200).json({
            message: "Alimento encontrado com sucesso!",
            food
        });

    } catch (error) {
        // Verifica se o ID informado é inválido
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID do alimento inválido."
            });
        }

        console.error("Erro ao buscar alimento:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar alimento."
        });
    }
};


 
// Atualizar um alimento
const updateFood = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);

        // Verifica se o alimento existe
        if (!food) {
            return res.status(404).json({
                message: "Alimento não encontrado."
            });
        }

        // Verifica se o alimento pertence ao restaurante autenticado
        if (food.restaurant.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Você só pode atualizar alimentos do seu restaurante."
            });
        }

        const {
            name,
            description,
            price,
            image,
            category,
            isAvailable
        } = req.body;

        // Atualiza somente os campos enviados
        if (name !== undefined) food.name = name;
        if (description !== undefined) food.description = description;
        if (image !== undefined) food.image = image;
        if (category !== undefined) food.category = category;
        if (isAvailable !== undefined) food.isAvailable = isAvailable;

        // Verifica se o preço é válido
        if (price !== undefined) {
            if (Number(price) < 0 || isNaN(Number(price))) {
                return res.status(400).json({
                    message: "Informe um preço válido."
                });
            }

            food.price = Number(price);
        }

        await food.save();

        return res.status(200).json({
            message: "Alimento atualizado com sucesso!",
            food
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID do alimento inválido."
            });
        }

        console.error("Erro ao atualizar alimento:", error);

        return res.status(500).json({
            message: "Erro interno ao atualizar alimento."
        });
    }
};


 
// Excluir um alimento
const deleteFood = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);

        // Verifica se o alimento existe
        if (!food) {
            return res.status(404).json({
                message: "Alimento não encontrado."
            });
        }

        // Verifica se o alimento pertence ao restaurante autenticado
        if (food.restaurant.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Você só pode excluir alimentos do seu restaurante."
            });
        }

        await Food.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Alimento excluído com sucesso!"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID do alimento inválido."
            });
        }

        console.error("Erro ao excluir alimento:", error);

        return res.status(500).json({
            message: "Erro interno ao excluir alimento."
        });
    }
};


module.exports = {
    registerFood,
    getFoods,
    getFoodById,
    updateFood,
    deleteFood
};