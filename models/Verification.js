const mongoose = require("mongoose");

const verificationSchema = new mongoose.Schema({

    telegramId: {
        type: Number,
        required: true,
        unique: true,
    },

    verified: {
        type: Boolean,
        default: false,
    },

    verifiedAt: {
        type: Date,
        default: null,
    },

});

module.exports = mongoose.model(
    "Verification",
    verificationSchema
);