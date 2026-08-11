const GroupMember = require("../models/GroupMember");
const missions = require("../data/missions");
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
        // Daily Mission
        // =========================

        const dailyTarget = 20;

        const dailyProgress = Math.min(
            user.dailyMessages,
            dailyTarget
        );

        const dailyStatus =
            user.dailyMissionClaimed
                ? "✅ Completed"
                : "⏳ In Progress";

        // =========================
        // Weekly Mission
        // =========================

        const weeklyMission = missions[0];

        const weeklyProgress = Math.min(
            user.weeklyMessages,
            weeklyMission.target
        );

        const weeklyStatus =
            user.weeklyMissionClaimed
                ? "✅ Completed"
                : "⏳ In Progress";

        // =========================
        // Send Message
        // =========================

        const message = await ctx.reply(
`🎯 Ghoulswap Missions

━━━━━━━━━━━━━━

📅 Daily Mission

💬 Send ${dailyTarget} Messages

📈 Progress: ${dailyProgress}/${dailyTarget}

🎁 Reward: +100 XP

${dailyStatus}

━━━━━━━━━━━━━━

🗓 Weekly Mission

${weeklyMission.name}

📈 Progress: ${weeklyProgress}/${weeklyMission.target}

🎁 Reward: +${weeklyMission.reward} XP

${weeklyStatus}`
        );

        // Delete after 30 seconds
        deleteAfter(
            ctx,
            message,
            30
        );

    } catch (err) {

        console.log(
            "Missions Error:",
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