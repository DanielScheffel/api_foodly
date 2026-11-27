
const Category = require("../models/Category");

// Cadastrar uma categoria
const createCategory = async (req, res) => {
    try {
        const { name, description, image, type } = req.body;

        // Verifica os campos obrigatórios
        if (!name || !type) {
            return res.status(400).json({
                message: "Informe o nome e o tipo da categoria."
            });
        }

        // Verifica o tipo da categoria
        if (!["food", "restaurant"].includes(type)) {
            return res.status(400).json({
                message: "Tipo de categoria inválido."
            });
        }

        // Verifica se a categoria já existe
        const existingCategory = await Category.findOne({
            name: name.trim()
        });

        if (existingCategory) {
            return res.status(409).json({
                message: "Essa categoria já está cadastrada."
            });
        }

        // Cria a categoria
        const category = await Category.create({
            name,
            description,
            image,
            type
        });

        return res.status(201).json({
            message: "Categoria cadastrada com sucesso!",
            category
        });

    } catch (error) {
        console.error("Erro ao cadastrar categoria:", error);

        return res.status(500).json({
            message: "Erro interno ao cadastrar categoria."
        });
    }
};


 // Listar categorias
const getCategories = async (req, res) => {
    try {
        const { type } = req.query;

        // Filtra pelo tipo, caso seja informado
        const filter = { isActive: true };

        if (type) {
            if (!["food", "restaurant"].includes(type)) {
                return res.status(400).json({
                    message: "Tipo de categoria inválido."
                });
            }

            filter.type = type;
        }

        const categories = await Category.find(filter)
            .sort({ name: 1 });

        return res.status(200).json({
            message: "Categorias encontradas com sucesso!",
            total: categories.length,
            categories
        });

    } catch (error) {
        console.error("Erro ao buscar categorias:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar categorias."
        });
    }
};


 // Buscar categoria pelo ID
const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).json({
                message: "Categoria não encontrada."
            });
        }

        return res.status(200).json({
            message: "Categoria encontrada com sucesso!",
            category
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID da categoria inválido."
            });
        }

        console.error("Erro ao buscar categoria:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar categoria."
        });
    }
};


 // Atualizar categoria
const updateCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).json({
                message: "Categoria não encontrada."
            });
        }

        const { name, description, image, type, isActive } = req.body;

        // Verifica se o nome já está sendo utilizado
        if (name && name.trim().toLowerCase() !== category.name.toLowerCase()) {
            const existingCategory = await Category.findOne({
                name: name.trim(),
                _id: { $ne: category._id }
            });

            if (existingCategory) {
                return res.status(409).json({
                    message: "Esse nome já está sendo utilizado."
                });
            }

            category.name = name.trim();
        }

        // Atualiza a descrição
        if (description !== undefined) {
            category.description = description;
        }

        // Atualiza a imagem
        if (image !== undefined) {
            category.image = image;
        }

        // Atualiza o tipo
        if (type !== undefined) {
            if (!["food", "restaurant"].includes(type)) {
                return res.status(400).json({
                    message: "Tipo de categoria inválido."
                });
            }

            category.type = type;
        }

        // Atualiza a situação
        if (isActive !== undefined) {
            category.isActive = isActive;
        }

        await category.save();

        return res.status(200).json({
            message: "Categoria atualizada com sucesso!",
            category
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID da categoria inválido."
            });
        }

        console.error("Erro ao atualizar categoria:", error);

        return res.status(500).json({
            message: "Erro interno ao atualizar categoria."
        });
    }
};


 // Excluir categoria
const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);

        if (!category) {
            return res.status(404).json({
                message: "Categoria não encontrada."
            });
        }

        return res.status(200).json({
            message: "Categoria excluída com sucesso!"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID da categoria inválido."
            });
        }

        console.error("Erro ao excluir categoria:", error);

        return res.status(500).json({
            message: "Erro interno ao excluir categoria."
        });
    }
};


module.exports = {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};