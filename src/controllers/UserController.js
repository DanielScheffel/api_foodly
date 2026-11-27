const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Cadastrar usuário
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    // Verificar campos obrigatórios
    if (!name?.trim() || !email?.trim() || !password || !phone?.trim()) {
      return res.status(400).json({
        message: "Preencha todos os campos obrigatórios.",
      });
    }

    // Verificar se a senha possui pelo menos 6 caracteres
    if (password.length < 6) {
      return res.status(400).json({
        message: "A senha deve possuir pelo menos 6 caracteres.",
      });
    }

    // Padronizar o e-mail
    const normalizedEmail = email.trim().toLowerCase();

    // Verificar se o e-mail já está cadastrado
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "Este e-mail já está cadastrado.",
      });
    }

    // Criptografar a senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Criar usuário
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      phone: phone.trim(),
      address: address?.trim() || "",
    });

    // Retornar os dados sem a senha
    return res.status(201).json({
      message: "Usuário cadastrado com sucesso!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);

    return res.status(500).json({
      message: "Erro interno ao cadastrar usuário.",
    });
  }
};

// Realizar login do usuário
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "Informe o e-mail e a senha."
      });
    }

    // Verificar se o e-mail possui um formato válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        message: "Informe um e-mail válido.",
      });
    }

    // O password precisa ser selecionado porque está protegido no model
    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    // Verificar se o usuário existe
    if (!user) {
      return res.status(401).json({
        message: "E-mail ou senha incorretos.",
      });
    }

    // Comparar a senha informada com a senha criptografada
    const passwordCorrect = await bcrypt.compare(password, user.password);

    if (!passwordCorrect) {
      return res.status(401).json({
        message: "E-mail ou senha incorretos.",
      });
    }

    // Gerar token JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    // Retornar token e dados do usuário
    return res.status(200).json({
      message: "Login realizado com sucesso!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Erro ao realizar login:", error);

    return res.status(500).json({
      message: "Erro interno ao realizar login.",
    });
  }
};

// Consultar perfil do usuário autenticado
const getMyProfile = async (req, res) => {
  try {
    // Buscar o usuário pelo ID presente no token JWT
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado.",
      });
    }

    return res.status(200).json({
      message: "Perfil encontrado com sucesso!",
      user,
    });
  } catch (error) {
    console.error("Erro ao consultar perfil:", error);

    return res.status(500).json({
      message: "Erro interno ao consultar perfil.",
    });
  }
};

// Listar todos os usuários
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    return res.status(200).json({
      message: "Usuários encontrados com sucesso!",
      total: users.length,
      users,
    });
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);

    return res.status(500).json({
      message: "Erro interno ao buscar usuários.",
    });
  }
};

// Buscar usuário por ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id !== id && req.user.role !== "admin") {
      return res.status(403).json({
        message: "Você não tem permissão para consultar este usuário.",
      });
    }

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado.",
      });
    }

    return res.status(200).json({
      message: "Usuário encontrado com sucesso!",
      user,
    });
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "ID de usuário inválido.",
      });
    }

    return res.status(500).json({
      message: "Erro interno ao buscar usuário.",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, email, phone, address } = req.body;

    // Verificar se existe pelo menos um campo para atualizar
    if (
      name === undefined &&
      email === undefined &&
      phone === undefined &&
      address === undefined
    ) {
      return res.status(400).json({
        message: "Informe pelo menos um campo para atualizar.",
      });
    }

    if (req.user.id !== id && req.user.role !== "admin") {
      return res.status(403).json({
        message: "Você não tem permissão para atualizar este usuário.",
      });
    }

    // Verificar se o usuário existe
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado.",
      });
    }

    // Verificar se o novo e-mail já pertence a outro usuário
    if (email && email.trim().toLowerCase() !== user.email) {
      const emailExists = await User.findOne({
        email: email.trim().toLowerCase(),
      });

      if (emailExists) {
        return res.status(409).json({
          message: "Este e-mail já está sendo utilizado.",
        });
      }
    }

    // Atualizar somente os campos permitidos
    if (name !== undefined) user.name = name.trim();
    if (email !== undefined) {
      user.email = email.trim().toLowerCase();
    }
    if (phone !== undefined) user.phone = phone.trim();
    if (address !== undefined) user.address = address.trim();

    await user.save();

    return res.status(200).json({
      message: "Usuário atualizado com sucesso!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "ID de usuário inválido.",
      });
    }

    return res.status(500).json({
      message: "Erro interno ao atualizar usuário.",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id !== id && req.user.role !== "admin") {
      return res.status(403).json({
        message: "Você não tem permissão para excluir este usuário.",
      });
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado.",
      });
    }

    return res.status(200).json({
      message: "Usuário excluído com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao excluir usuário:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "ID de usuário inválido.",
      });
    }

    return res.status(500).json({
      message: "Erro interno ao excluir usuário.",
    });
  }
};

module.exports = {
  registerUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  loginUser,
  getMyProfile,
};
