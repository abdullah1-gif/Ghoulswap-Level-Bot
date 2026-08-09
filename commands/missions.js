const User = require("../models/User");
const missions = require("../data/missions");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {
    try {

        const user = await User.findOne({
            telegramId: ctx.from.id,
        });

        if (!user) {
            const message = await ctx.reply("❌ Use /start first.");
            deleteAfter(ctx, message, 30);
            return;
        }

        // ===== Daily Mission =====

        const dailyTarget = 20;

        const dailyProgress = Math.min(
            user.dailyMessages,
            dailyTarget
        );

        const dailyStatus =
            user.dailyMissionClaimed
                ? "✅ Completed"
                : "⏳ In Progress";

        // ===== Weekly Mission =====

        const weeklyMission = missions[0];

        const weeklyProgress = Math.min(
            user.weeklyMessages,
            weeklyMission.target
        );

        const weeklyStatus =
            user.weeklyMissionClaimed
                ? "✅ Completed"
                : "⏳ In Progress";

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

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.log(err);

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, message, 30);
    }
};