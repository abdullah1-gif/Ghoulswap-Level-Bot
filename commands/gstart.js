const { Markup } = require("telegraf");
const checkAdmin = require("../utils/isAdmin");
const Giveaway = require("../models/Giveaway");
const giveawayMessage = require("../utils/giveawayMessage");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {

            const message = await ctx.reply(
                "❌ Only group admins can use this command."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const text = ctx.message.text
            .replace("/gstart", "")
            .trim();

        if (!text) {

            const message = await ctx.reply(
`❌ Usage:

/gstart Prize | Winners | Duration

Example:

/gstart 100 HBAR | 1 | 10m`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const parts = text
            .split("|")
            .map(part => part.trim());

        if (parts.length !== 3) {

            const message = await ctx.reply(
`❌ Invalid format.

Example:

/gstart 100 HBAR | 1 | 10m`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const prize = parts[0];
        const winners = Number(parts[1]);
        const duration = parts[2];

        if (!prize) {

            const message = await ctx.reply(
                "❌ Invalid prize."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        if (isNaN(winners) || winners <= 0) {

            const message = await ctx.reply(
                "❌ Invalid winner count."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        if (!duration) {

            const message = await ctx.reply(
                "❌ Invalid duration."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Duration Parser
        // =========================

        const match = duration.match(/^(\d+)(m|h|d)$/i);

        if (!match) {

            const message = await ctx.reply(
`❌ Invalid duration.

Examples:

10m
1h
2d`
            );

            deleteAfter(ctx, message, 30);
            return;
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

        const endAt = new Date(
            Date.now() + milliseconds
        );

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

        const giveawayCard =
            giveawayMessage(giveaway);

        const message = await ctx.reply(
            giveawayCard.text,
            giveawayCard.extra
        );

        giveaway.messageId = message.message_id;

        await giveaway.save();

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};