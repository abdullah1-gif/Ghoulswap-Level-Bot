const GroupMember = require("../models/GroupMember");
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
        // Get Top 10 Members
        // From THIS Group Only
        // =========================

        const users = await GroupMember.find({
            groupId: ctx.chat.id,
        })
            .sort({
                level: -1,
                totalXP: -1,
            })
            .limit(10);

        if (users.length === 0) {

            const message = await ctx.reply(
                "📭 No users found."
            );

            deleteAfter(
                ctx,
                message,
                30
            );

            return;
        }

        // =========================
        // Build Leaderboard
        // =========================

        let message =
`🏆 Ghoulswap Leaderboard

━━━━━━━━━━━━━━

`;

        users.forEach((user, index) => {

            let position;

            switch (index) {

                case 0:
                    position = "🥇";
                    break;

                case 1:
                    position = "🥈";
                    break;

                case 2:
                    position = "🥉";
                    break;

                default:
                    position = `${index + 1}.`;
            }

            const role = getRole(
                user.level
            );

            message +=
`${position} ${user.firstName}
👑 ${role}
⭐ Level: ${user.level}
🏆 Total XP: ${user.totalXP}

━━━━━━━━━━━━━━

`;
        });

        // =========================
        // Send Leaderboard
        // =========================

        const sentMessage = await ctx.reply(
            message
        );

        // Delete after 30 seconds
        deleteAfter(
            ctx,
            sentMessage,
            30
        );

    } catch (err) {

        console.log(
            "Leaderboard Error:",
            err
        );

        const errorMessage = await ctx.reply(
            "❌ Failed to load leaderboard."
        );

        deleteAfter(
            ctx,
            errorMessage,
            30
        );
    }
};