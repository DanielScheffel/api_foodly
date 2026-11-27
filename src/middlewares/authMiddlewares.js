
const jwt = require("jsonwebtoken");

// Verificar se o usuário está autenticado
const authMiddleware = (req, res, next) => {
  try {
    // Receber o token enviado no cabeçalho
    const authHeader = req.headers.authorization;

    // Verificar se o token foi informado
    if (!authHeader) {
      return res.status(401).json({
        message: "Acesso não autorizado. Token não informado."
      });
    }

    // Separar a palavra Bearer do token
    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({
        message: "Formato do token inválido."
      });
    }

    const token = parts[1];

    // Verificar se o token é válido
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardar os dados do usuário na requisição
    req.user = decoded;

    // Permitir que a requisição continue
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Token inválido ou expirado."
    });
  }
};

module.exports = authMiddleware;
