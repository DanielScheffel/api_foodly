
const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {

    // Verificar se o usuário está autenticado
    if (!req.user) {
      return res.status(401).json({
        message: "Você precisa estar autenticado."
      });
    }

    // Verificar se o papel do usuário tem permissão
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Você não tem permissão para acessar este recurso."
      });
    }

    // Permitir acesso
    next();
  };
};

module.exports = roleMiddleware;
