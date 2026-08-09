const User = require("../models/User");
const mainMenu = require("../keyboards/mainMenu");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        let user = await User.findOne({
            telegramId: ctx.from.id,
        });

        // =========================
        // Create New User
        // =========================

        if (!user) {

            user = await User.create({

                telegramId: ctx.from.id,

                username: ctx.from.username || "",

                firstName: ctx.from.first_name || "",

                lastName: ctx.from.last_name || "",

                groups: (
                    ctx.chat.type === "group" ||
                    ctx.chat.type === "supergroup"
                )
                    ? [ctx.chat.id]
                    : [],

            });

        } else {

            // =========================
            // Save Group Membership
            // =========================

            if (
                ctx.chat.type === "group" ||
                ctx.chat.type === "supergroup"
            ) {

                if (!user.groups.includes(ctx.chat.id)) {

                    user.groups.push(ctx.chat.id);

                    await user.save();

                    console.log(
                        `✅ Group Added: ${ctx.chat.id} -> ${user.telegramId}`
                    );

                }

            }

        }

        // =========================
        // Welcome Message
        // =========================

        const message = await ctx.reply(
`👻 Welcome to Ghoulswap Level Bot!

Level up by chatting in the community, earn XP, climb the leaderboard, and unlock rewards.

Choose an option below 👇`,
            mainMenu
        );

        // Delete after 30 seconds
        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.error("Start Command Error:", err);

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, message, 30);
    }

};