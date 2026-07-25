const User = require("../models/User");
const missions = require("../data/missions");

module.exports = async (ctx) => {
    try {

        const user = await User.findOne({
            telegramId: ctx.from.id,
        });

        if (!user) {
            return ctx.reply("❌ Use /start first.");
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

        return ctx.reply(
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

    } catch (err) {
        console.log(err);
        ctx.reply("❌ Something went wrong.");
    }
};