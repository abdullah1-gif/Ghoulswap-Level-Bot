const Giveaway = require("../models/Giveaway");
const giveawayMessage = require("../utils/giveawayMessage");

module.exports = (bot) => {

    bot.action(/^giveaway_join_(.+)$/, async (ctx) => {

        try {

            const giveawayId = ctx.match[1];

            const giveaway = await Giveaway.findById(giveawayId);

            if (!giveaway) {

                return ctx.answerCbQuery(
                    "❌ Giveaway not found.",
                    {
                        show_alert: true,
                    }
                );

            }

            if (giveaway.ended) {

                return ctx.answerCbQuery(
                    "❌ This giveaway has ended.",
                    {
                        show_alert: true,
                    }
                );

            }

            // =========================
            // Duplicate Check
            // =========================

            const alreadyJoined = giveaway.participants.some(

                participant => participant.telegramId === ctx.from.id

            );

            if (alreadyJoined) {

                return ctx.answerCbQuery(
                    "⚠️ You have already joined this giveaway.",
                    {
                        show_alert: true,
                    }
                );

            }

            // =========================
            // Add Participant
            // =========================

            giveaway.participants.push({

                telegramId: ctx.from.id,

                firstName: ctx.from.first_name,

                username: ctx.from.username || null,

            });

            await giveaway.save();

            // =========================
            // Update Giveaway Card
            // =========================

            const giveawayCard = giveawayMessage(giveaway);

            await ctx.telegram.editMessageText(

                giveaway.chatId,

                giveaway.messageId,

                undefined,

                giveawayCard.text,

                giveawayCard.extra

            );

            return ctx.answerCbQuery(
                "🎉 Successfully joined the giveaway!"
            );

        } catch (err) {

            console.log("Giveaway Join Error:");
            console.log(err);

            return ctx.answerCbQuery(
                "❌ Something went wrong.",
                {
                    show_alert: true,
                }
            );

        }

    });

};