const Restaurant = require("../models/Restaurant");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Listar todos os restaurantes
const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find();

    return res.status(200).json({
      message: "Restaurantes encontrados com sucesso!",
      total: restaurants.length,
      restaurants
    });

  } catch (error) {
    console.error("Erro ao buscar restaurantes:", error);

    return res.status(500).json({
      message: "Erro interno ao buscar restaurantes."
    });
  }
};


// Cadastrar um novo restaurante
const registerRestaurant = async (req, res) => {
  try {
    const {
      name,
      responsibleName,
      email,
      password,
      phone,
      address,
      category
    } = req.body;

    // Verificar se todos os campos obrigatórios foram informados
    if (
      !name ||
      !responsibleName ||
      !email ||
      !password ||
      !phone ||
      !address ||
      !category
    ) {
      return res.status(400).json({
        message: "Preencha todos os campos obrigatórios."
      });
    }

    // Verificar se o e-mail já está cadastrado
    const restaurantExists = await Restaurant.findOne({
      email: email.trim().toLowerCase()
    });

    if (restaurantExists) {
      return res.status(409).json({
        message: "Este e-mail já está cadastrado."
      });
    }

    // Criptografar a senha antes de salvar
    const hashedPassword = await bcrypt.hash(password, 10);

    // Criar o restaurante no banco de dados
    const restaurant = await Restaurant.create({
      name,
      responsibleName,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      phone,
      address,
      category
    });

    // Retornar os dados sem mostrar a senha
    return res.status(201).json({
      message: "Restaurante cadastrado com sucesso!",
      restaurant: {
        id: restaurant._id,
        name: restaurant.name,
        responsibleName: restaurant.responsibleName,
        email: restaurant.email,
        phone: restaurant.phone,
        address: restaurant.address,
        category: restaurant.category
      }
    });

  } catch (error) {
    console.error("Erro ao cadastrar restaurante:", error);

    return res.status(500).json({
      message: "Erro interno ao cadastrar restaurante."
    });
  }
};


 // Realizar login do restaurante
const loginRestaurant = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Verificar se os campos foram informados
    if (!email || !password) {
      return res.status(400).json({
        message: "Informe o e-mail e a senha."
      });
    }

    // Buscar restaurante pelo e-mail
    const restaurant = await Restaurant.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");

    // Verificar se o restaurante existe
    if (!restaurant) {
      return res.status(401).json({
        message: "E-mail ou senha incorretos."
      });
    }

    // Comparar a senha informada com a senha criptografada
    const passwordCorrect = await bcrypt.compare(
      password,
      restaurant.password
    );

    if (!passwordCorrect) {
      return res.status(401).json({
        message: "E-mail ou senha incorretos."
      });
    }

    // Gerar token de autenticação
    const token = jwt.sign(
      {
        id: restaurant._id,
        role: "restaurant",
        accountType: "restaurant"
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Retornar o token e os dados do restaurante
    return res.status(200).json({
      message: "Login do restaurante realizado com sucesso!",
      token,
      restaurant: {
        id: restaurant._id,
        name: restaurant.name,
        email: restaurant.email,
        role: "restaurant"
      }
    });

  } catch (error) {
    console.error("Erro ao realizar login do restaurante:", error);

    return res.status(500).json({
      message: "Erro interno ao realizar login."
    });
  }
};


 // Buscar um restaurante pelo ID
const getRestaurantById = async (req, res) => {
  try {
    // Buscar o restaurante pelo ID recebido na URL
    const restaurant = await Restaurant.findById(req.params.id)
      .select("-password");

    // Verificar se o restaurante existe
    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurante não encontrado."
      });
    }

    // Retornar os dados do restaurante
    return res.status(200).json({
      message: "Restaurante encontrado com sucesso!",
      restaurant
    });

  } catch (error) {
    console.error("Erro ao buscar restaurante:", error);

    // Verificar se o ID informado é inválido
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "ID de restaurante inválido."
      });
    }

    return res.status(500).json({
      message: "Erro interno ao buscar restaurante."
    });
  }
};



 // Atualizar os dados de um restaurante
const updateRestaurant = async (req, res) => {
  try {
    const { id } = req.params;

    // Buscar o restaurante pelo ID
    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurante não encontrado."
      });
    }

    // Campos que podem ser atualizados
    const fields = [
      "name",
      "responsibleName",
      "email",
      "phone",
      "address",
      "category",
      "description",
      "image"
    ];

    // Atualizar somente os campos permitidos
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        restaurant[field] = req.body[field];
      }
    });

    // Normalizar o e-mail
    if (req.body.email) {
      restaurant.email = req.body.email.trim().toLowerCase();

      const emailExists = await Restaurant.findOne({
        email: restaurant.email,
        _id: { $ne: id }
      });

      if (emailExists) {
        return res.status(409).json({
          message: "Este e-mail já está cadastrado."
        });
      }
    }

    // Salvar alterações
    await restaurant.save();

    return res.status(200).json({
      message: "Restaurante atualizado com sucesso!",
      restaurant: {
        id: restaurant._id,
        name: restaurant.name,
        responsibleName: restaurant.responsibleName,
        email: restaurant.email,
        phone: restaurant.phone,
        address: restaurant.address,
        category: restaurant.category,
        description: restaurant.description,
        image: restaurant.image
      }
    });

  } catch (error) {
    console.error("Erro ao atualizar restaurante:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "ID de restaurante inválido."
      });
    }

    return res.status(500).json({
      message: "Erro interno ao atualizar restaurante."
    });
  }
};


// Excluir um restaurante
const deleteRestaurant = async (req, res) => {
  try {
    const { id } = req.params;

    // Procurar e excluir o restaurante
    const restaurant = await Restaurant.findByIdAndDelete(id);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurante não encontrado."
      });
    }

    return res.status(200).json({
      message: "Restaurante excluído com sucesso!"
    });

  } catch (error) {
    console.error("Erro ao excluir restaurante:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "ID de restaurante inválido."
      });
    }

    return res.status(500).json({
      message: "Erro interno ao excluir restaurante."
    });
  }
};


module.exports = {
  getRestaurants,
  registerRestaurant,
  getRestaurantById,
  updateRestaurant,
  deleteRestaurant,
  loginRestaurant
};
