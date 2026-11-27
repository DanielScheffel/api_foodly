
const restaurantOwnerMiddleware = (req, res, next) => {
    // Verifica se o restaurante está tentando acessar seu próprio cadastro
    if (req.params.id !== req.user.id) {
        return res.status(403).json({
            message: "Você só pode alterar ou excluir seu próprio restaurante."
        });
    }

    next();
};

module.exports = restaurantOwnerMiddleware;
