const mongoose = require("mongoose");

const giveawaySchema = new mongoose.Schema({

    messageId: Number,

    chatId: Number,

    prize: String,

    winners: Number,

    endAt: Date,

    hostedBy: Number,

    participants: [

        {

            telegramId: Number,

            firstName: String,

            username: String,

        }

    ],

    ended: {

        type: Boolean,

        default: false,

    },

    createdAt: {

        type: Date,

        default: Date.now,

    },

});

module.exports = mongoose.model(
    "Giveaway",
    giveawaySchema
);