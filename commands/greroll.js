const Giveaway = require("../models/Giveaway");
const checkAdmin = require("../utils/isAdmin");
const pickWinner = require("../utils/pickWinner");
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

/greroll GiveawayID`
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

        if (!giveaway.ended) {

            const message = await ctx.reply(
                "❌ Giveaway has not ended yet."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        if (giveaway.participants.length === 0) {

            const message = await ctx.reply(
                "❌ No participants found."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const winners = pickWinner(
            giveaway.participants,
            giveaway.winners
        );

        let winnerText = winners.map(user => {

            if (user.username) {

                return `🥇 @${user.username}`;

            }

            return `🥇 [${user.firstName}](tg://user?id=${user.telegramId})`;

        }).join("\n");

        const message = await ctx.reply(
`🔄 *GIVEAWAY REROLLED*

━━━━━━━━━━━━━━

🎁 *Prize*
${giveaway.prize}

🏆 *New Winner(s)*

${winnerText}

🎉 Congratulations!`,

            {
                parse_mode: "Markdown"
            }
        );

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};