const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    responsibleName: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    phone: {
        type: String,
        required: true,
        trim: true
    },

    address: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        trim: true
    },

    image: {
        type: String
    },

    isActive: {
        type: Boolean,
        default: true
    }
},
    {
        timestamps: true
    }

);

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

module.exports = Restaurant;