
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("Conexão com o banco de dados MongoDB estabelecida com sucesso!");
    } catch (error) {
        console.error("Erro ao conectar ao banco de dados MongoDB:", error);
        throw error;
    }
};

module.exports = connectDB;
