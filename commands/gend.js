const Giveaway = require("../models/Giveaway");
const checkAdmin = require("../utils/isAdmin");
const pickWinner = require("../utils/pickWinner");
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

        const args = ctx.message.text.split(" ");

        if (args.length < 2) {

            const message = await ctx.reply(
`❌ Usage:

/gend GiveawayID`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const giveawayId = args[1];

        const giveaway = await Giveaway.findById(giveawayId);

        if (!giveaway) {

            const message = await ctx.reply(
                "❌ Giveaway not found."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        if (giveaway.ended) {

            const message = await ctx.reply(
                "❌ Giveaway has already ended."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Pick Winner
        // =========================

        const winners = pickWinner(
            giveaway.participants,
            giveaway.winners
        );

        let winnerText = "No valid participants.";

        if (winners.length > 0) {

            winnerText = winners.map(user => {

                if (user.username) {

                    return `🥇 @${user.username}`;

                }

                return `🥇 [${user.firstName}](tg://user?id=${user.telegramId})`;

            }).join("\n");

        }

        // =========================
        // End Giveaway
        // =========================

        giveaway.ended = true;

        await giveaway.save();

        // =========================
        // Update Giveaway Message
        // =========================

        const giveawayCard = giveawayMessage(
            giveaway,
            winnerText
        );

        await ctx.telegram.editMessageText(
            giveaway.chatId,
            giveaway.messageId,
            undefined,
            giveawayCard.text,
            giveawayCard.extra
        );

        // =========================
        // Winner Announcement
        // =========================

        console.log(
            `✅ Giveaway Manually Ended: ${giveaway._id}`
        );

    } catch (err) {

        console.log("Giveaway End Error:");
        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};