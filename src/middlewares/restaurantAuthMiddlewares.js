
const restaurantAuthMiddleware = (req, res, next) => {
    // Verifica se existe um usuário autenticado
    if (!req.user) {
        return res.status(401).json({
            message: "Você precisa estar autenticado."
        });
    }

    // Verifica se o token pertence a uma conta de restaurante
    if (req.user.accountType !== "restaurant") {
        return res.status(403).json({
            message: "Acesso permitido somente para restaurantes."
        });
    }

    // Se passou pelas verificações, permite continuar
    next();
};

module.exports = restaurantAuthMiddleware;