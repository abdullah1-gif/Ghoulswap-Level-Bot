const User = require("../models/User");
const addXP = require("../utils/addXP");
const checkDailyStreak = require("../utils/checkDailyStreak");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {
    try {

        const user = await User.findOne({
            telegramId: ctx.from.id
        });

        if (!user) {
            const message = await ctx.reply("❌ Use /start first.");
            deleteAfter(ctx, message, 30);
            return;
        }

        const now = new Date();

        if (user.lastDaily) {

            const diff = now - user.lastDaily;
            const cooldown = 24 * 60 * 60 * 1000;

            if (diff < cooldown) {

                const remaining = cooldown - diff;

                const hours = Math.floor(
                    remaining / (1000 * 60 * 60)
                );

                const minutes = Math.floor(
                    (remaining % (1000 * 60 * 60)) / (1000 * 60)
                );

                const message = await ctx.reply(
`⏳ Daily reward already claimed.

Come back in:

${hours}h ${minutes}m`
                );

                deleteAfter(ctx, message, 30);
                return;
            }
        }

        // Add XP using utility
        checkDailyStreak(user);

        const result = await addXP(user, 50);

        if (result.leveledUp) {

            const message = await ctx.reply(
`🎉 Daily Reward Claimed!

⭐ +50 XP

🔥 Current Streak: ${user.dailyStreak} Day(s)

🎊 Congratulations!

You reached Level ${result.level}!`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const message = await ctx.reply(
`🎁 Daily Reward Claimed!

⭐ +50 XP

🔥 Current Streak: ${user.dailyStreak} Day(s)

Come back tomorrow 🚀`
        );

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.log(err);

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, message, 30);
    }
};