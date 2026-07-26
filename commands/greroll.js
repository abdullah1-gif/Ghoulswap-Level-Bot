const Giveaway = require("../models/Giveaway");
const checkAdmin = require("../utils/isAdmin");
const pickWinner = require("../utils/pickWinner");

module.exports = async (ctx) => {

    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {

            return ctx.reply(
                "❌ Only group admins can use this command."
            );

        }

        const args = ctx.message.text.split(" ");

        if (args.length < 2) {

            return ctx.reply(

`❌ Usage:

/greroll GiveawayID`

            );

        }

        const giveawayId = args[1];

        const giveaway = await Giveaway.findById(giveawayId);

        if (!giveaway) {

            return ctx.reply(
                "❌ Giveaway not found."
            );

        }

        if (!giveaway.ended) {

            return ctx.reply(
                "❌ Giveaway has not ended yet."
            );

        }

        if (giveaway.participants.length === 0) {

            return ctx.reply(
                "❌ No participants found."
            );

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

        await ctx.reply(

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

    } catch (err) {

        console.log(err);

        ctx.reply(
            "❌ Something went wrong."
        );

    }

};