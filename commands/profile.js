const GroupMember = require("../models/GroupMember");

const { requiredXP } = require("../utils/levelSystem");
const getRole = require("../utils/getRole");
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
        // Role
        // =========================

        const role = getRole(user.level);

        // =========================
        // XP Progress
        // =========================

        const neededXP = requiredXP(user.level);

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

        const progress =
            "█".repeat(filled) +
            "░".repeat(10 - filled);

        // =========================
        // Profile Message
        // =========================

        const message = await ctx.reply(
`👤 Ghoulswap Profile

━━━━━━━━━━━━━━

👤 ${user.firstName}

👑 Role: ${role}

⭐ Level: ${user.level}
⚡ XP: ${user.xp}/${neededXP}

📊 ${progress} ${percent}%

🔥 Daily Streak: ${user.dailyStreak} Day(s)

📅 Joined:
${user.joinedAt.toDateString()}`
        );

        // Delete after 30 seconds
        deleteAfter(
            ctx,
            message,
            30
        );

    } catch (err) {

        console.log(
            "Profile Error:",
            err
        );

    }
};