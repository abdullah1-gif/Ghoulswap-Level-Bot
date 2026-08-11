const GroupMember = require("../models/GroupMember");
const addXP = require("../utils/addXP");
const checkDailyStreak = require("../utils/checkDailyStreak");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        // Only groups
        if (
            ctx.chat.type !== "group" &&
            ctx.chat.type !== "supergroup"
        ) {
            const message = await ctx.reply(
                "❌ This command can only be used in groups."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // Find member inside THIS group
        const user = await GroupMember.findOne({
            groupId: ctx.chat.id,
            telegramId: ctx.from.id,
        });

        if (!user) {

            const message = await ctx.reply(
                "❌ You are not registered in this group yet. Send a message first."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const now = new Date();

        // =========================
        // Daily Cooldown
        // =========================

        if (user.lastDaily) {

            const diff = now - user.lastDaily;

            const cooldown =
                24 * 60 * 60 * 1000;

            if (diff < cooldown) {

                const remaining =
                    cooldown - diff;

                const hours = Math.floor(
                    remaining /
                    (1000 * 60 * 60)
                );

                const minutes = Math.floor(
                    (remaining %
                        (1000 * 60 * 60)) /
                    (1000 * 60)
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

        // =========================
        // Daily Streak
        // =========================

        checkDailyStreak(user);

        // =========================
        // Daily Reward
        // =========================

        const result = await addXP(
            user,
            50
        );

        // =========================
        // Response
        // =========================

        let messageText;

        if (result.leveledUp) {

            messageText =
`🎉 Daily Reward Claimed!

⭐ +50 XP

🔥 Current Streak: ${user.dailyStreak} Day(s)

🎊 Congratulations!

You reached Level ${result.level}!`;

        } else {

            messageText =
`🎁 Daily Reward Claimed!

⭐ +50 XP

🔥 Current Streak: ${user.dailyStreak} Day(s)

Come back tomorrow 🚀`;
        }

        const message = await ctx.reply(
            messageText
        );

        deleteAfter(
            ctx,
            message,
            30
        );

    } catch (err) {

        console.log(
            "Daily Command Error:",
            err
        );

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, message, 30);
    }
};