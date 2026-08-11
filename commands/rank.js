const GroupMember = require("../models/GroupMember");
const { requiredXP } = require("../utils/levelSystem");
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
        // Find User in THIS Group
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
        // Get Members of THIS Group
        // =========================

        const users = await GroupMember.find({
            groupId: ctx.chat.id,
        })
            .sort({
                level: -1,
                xp: -1,
            });

        // =========================
        // Calculate Rank
        // =========================

        const rank =
            users.findIndex(
                u =>
                    u.telegramId ===
                    user.telegramId
            ) + 1;

        // =========================
        // XP Progress
        // =========================

        const neededXP =
            requiredXP(user.level);

        const percent = Math.min(
            Math.floor(
                (user.xp / neededXP) * 100
            ),
            100
        );

        const filled = Math.min(
            Math.floor(percent / 10),
            10
        );

        const bar =
            "█".repeat(filled) +
            "░".repeat(10 - filled);

        // =========================
        // Rank Message
        // =========================

        const message = await ctx.reply(
`🏆 Ghoulswap Rank

━━━━━━━━━━━━━━

👤 ${user.firstName}

🏅 Rank: #${rank}

⭐ Level: ${user.level}

⚡ XP: ${user.xp}/${neededXP}

📈 ${bar} ${percent}%

━━━━━━━━━━━━━━`
        );

        // Delete after 30 seconds
        deleteAfter(
            ctx,
            message,
            30
        );

    } catch (err) {

        console.log(
            "Rank Error:",
            err
        );

        const message = await ctx.reply(
            "❌ Failed to load rank."
        );

        deleteAfter(
            ctx,
            message,
            30
        );
    }
};