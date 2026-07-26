const { Markup } = require("telegraf");
const checkAdmin = require("../utils/isAdmin");
const Giveaway = require("../models/Giveaway");
const giveawayMessage = require("../utils/giveawayMessage");

module.exports = async (ctx) => {

    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {

            return ctx.reply(
                "❌ Only group admins can use this command."
            );

        }

        const text = ctx.message.text.replace("/gstart", "").trim();

        if (!text) {

            return ctx.reply(
`❌ Usage:

/gstart Prize | Winners | Duration

Example:

/gstart 100 HBAR | 1 | 10m`
            );

        }

        const parts = text.split("|").map(part => part.trim());

        if (parts.length !== 3) {

            return ctx.reply(
`❌ Invalid format.

Example:

/gstart 100 HBAR | 1 | 10m`
            );

        }

        const prize = parts[0];
        const winners = Number(parts[1]);
        const duration = parts[2];

        if (!prize) {

            return ctx.reply("❌ Invalid prize.");

        }

        if (isNaN(winners) || winners <= 0) {

            return ctx.reply("❌ Invalid winner count.");

        }

        if (!duration) {

            return ctx.reply("❌ Invalid duration.");

        }

        // =========================
        // Duration Parser
        // =========================

        const match = duration.match(/^(\d+)(m|h|d)$/i);

        if (!match) {

            return ctx.reply(
`❌ Invalid duration.

Examples:

10m
1h
2d`
            );

        }

        const value = Number(match[1]);
        const unit = match[2].toLowerCase();

        let milliseconds = 0;

        if (unit === "m") {

            milliseconds = value * 60 * 1000;

        } else if (unit === "h") {

            milliseconds = value * 60 * 60 * 1000;

        } else {

            milliseconds = value * 24 * 60 * 60 * 1000;

        }

        const endAt = new Date(Date.now() + milliseconds);

        // =========================
        // Save Giveaway
        // =========================

        const giveaway = new Giveaway({

            chatId: ctx.chat.id,

            prize,

            winners,

            endAt,

            hostedBy: ctx.from.id,

        });

        await giveaway.save();

        // =========================
        // Giveaway Message
        // =========================

       // =========================
// Giveaway Message
// =========================

const giveawayCard = giveawayMessage(giveaway);

const message = await ctx.reply(
    giveawayCard.text,
    giveawayCard.extra
);
        giveaway.messageId = message.message_id;

        await giveaway.save();

    } catch (err) {

        console.log(err);

        ctx.reply(
            "❌ Something went wrong."
        );

    }

};