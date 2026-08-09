const User = require("../models/User");
const mainMenu = require("../keyboards/mainMenu");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        let user = await User.findOne({

            telegramId: ctx.from.id,

        });

        if (!user) {

            user = await User.create({

                telegramId: ctx.from.id,

                username: ctx.from.username || "",

                firstName: ctx.from.first_name || "",

                lastName: ctx.from.last_name || "",

            });

        }

        const message = await ctx.reply(
`👻 Welcome to Ghoulswap Level Bot!

Level up by chatting in the community, earn XP, climb the leaderboard, and unlock rewards.

Choose an option below 👇`,
            mainMenu
        );

        // Delete /start response after 30 seconds
        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.error(err);

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, message, 30);
    }

};