const GroupMember = require("../models/GroupMember");
const achievements = require("../data/achievements");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        // =========================
        // Only Groups
        // =========================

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

        // =========================
        // Find Member in THIS Group
        // =========================

        const user = await GroupMember.findOne({
            groupId: ctx.chat.id,
            telegramId: ctx.from.id,
        });

        if (!user) {

            const message = await ctx.reply(
                "❌ Use /start first."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Achievements
        // =========================

        let unlocked = "";
        let locked = "";

        for (const achievement of achievements) {

            if (
                user.achievements.includes(
                    achievement.id
                )
            ) {

                unlocked +=
                    `✅ ${achievement.name}\n`;

            } else {

                locked +=
                    `🔒 ${achievement.name}\n`;
            }
        }

        if (!unlocked) {
            unlocked = "None\n";
        }

        if (!locked) {
            locked = "None\n";
        }

        // =========================
        // Send Message
        // =========================

        const message = await ctx.reply(
`🏆 Ghoulswap Achievements

━━━━━━━━━━━━━━

✅ Unlocked

${unlocked}

━━━━━━━━━━━━━━

🔒 Locked

${locked}`
        );

        // Delete after 30 seconds
        deleteAfter(
            ctx,
            message,
            30
        );

    } catch (err) {

        console.log(
            "Achievements Error:",
            err
        );

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(
            ctx,
            message,
            30
        );
    }
};