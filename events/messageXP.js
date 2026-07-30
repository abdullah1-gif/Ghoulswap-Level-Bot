const User = require("../models/User");
const addXP = require("../utils/addXP");
const checkAchievements = require("../utils/checkAchievements");
const checkWeeklyMission = require("../utils/checkWeeklyMission");

module.exports = (bot) => {

    bot.on("text", async (ctx) => {

        try {

            // Ignore commands
            if (ctx.message.text.startsWith("/")) return;

            // Find user
            const user = await User.findOne({
                telegramId: ctx.from.id,
            });

            if (!user) return;

            // =========================
            // XP Cooldown
            // =========================

            const now = new Date();

            if (
                user.lastMessage &&
                now - user.lastMessage < 30000
            ) {
                return;
            }

            user.lastMessage = now;

            const groupId = ctx.chat.id;

if (!user.groups.includes(groupId)) {
    user.groups.push(groupId);
}

            // =========================
            // Message Counters
            // =========================

            user.dailyMessages++;
            user.messages++;
            user.weeklyMessages++;

            // =========================
            // Add XP
            // =========================

            const result = await addXP(user, 10);

            // =========================
            // Achievements
            // =========================

            await checkAchievements(ctx, user);

            // =========================
            // Weekly Mission
            // =========================

            await checkWeeklyMission(ctx, user);

            // =========================
            // Daily Mission
            // =========================

            if (
                user.dailyMessages >= 20 &&
                !user.dailyMissionClaimed
            ) {

                user.dailyMissionClaimed = true;
                await user.save();

                const missionReward = await addXP(user, 100);

                await ctx.reply(
`🎉 Daily Mission Completed!

🏆 Reward: +100 XP`
                );

                if (missionReward.leveledUp) {

                    await ctx.reply(
`🎊 Congratulations!

You reached Level ${missionReward.level}!`
                    );
                }
            }

            // =========================
            // Level Up
            // =========================

            if (result.leveledUp) {

                await ctx.reply(
`🎉 Congratulations ${ctx.from.first_name}!

You reached Level ${result.level}!`
                );
            }

        } catch (err) {

            console.log("MessageXP Error:", err);

        }

    });

};