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
            // Save Group Membership
            // =========================

            if (
                ctx.chat.type === "group" ||
                ctx.chat.type === "supergroup"
            ) {

                if (!user.groups.includes(ctx.chat.id)) {
                    user.groups.push(ctx.chat.id);
                }

            }

            // =========================
            // XP Cooldown
            // =========================

            const now = new Date();

            if (
                user.lastMessage &&
                now - user.lastMessage < 30000
            ) {

                await user.save();
                return;

            }

            user.lastMessage = now;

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

                const missionReward = await addXP(user, 100);

                const message = await ctx.reply(
`🎉 Daily Mission Completed!

🏆 Reward: +100 XP`
                );

                // Agar deleteAfter use kar rahe ho
                const deleteAfter = require("../utils/deleteAfter");
                deleteAfter(ctx, message, 30);

                if (missionReward.leveledUp) {

                    const levelMessage = await ctx.reply(
`🎊 Congratulations!

You reached Level ${missionReward.level}!`
                    );

                    deleteAfter(ctx, levelMessage, 30);

                }

            }

            // =========================
            // Level Up
            // =========================

            if (result.leveledUp) {

                const message = await ctx.reply(
`🎉 Congratulations ${ctx.from.first_name}!

You reached Level ${result.level}!`
                );

                const deleteAfter = require("../utils/deleteAfter");
                deleteAfter(ctx, message, 30);

            }

            // =========================
            // Save User
            // =========================

            await user.save();

        } catch (err) {

            console.log("MessageXP Error:", err);

        }

    });

};