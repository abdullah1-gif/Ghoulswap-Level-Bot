const User = require("../models/User");
const addXP = require("../utils/addXP");
const checkAchievements = require("../utils/checkAchievements");
const checkWeeklyMission = require("../utils/checkWeeklyMission");
const addWarning = require("../utils/addWarning");

const spamTracker = new Map();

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
            // Anti-Spam System
            // =========================

            const userId = ctx.from.id;
            const currentTime = Date.now();

            if (!spamTracker.has(userId)) {
                spamTracker.set(userId, []);
            }

            let messages = spamTracker.get(userId);

            messages = messages.filter(
                time => currentTime - time < 5000
            );

            messages.push(currentTime);

            spamTracker.set(userId, messages);

            if (messages.length >= 5) {

                spamTracker.set(userId, []);

                const warnings = await addWarning(user);

                await ctx.reply(
`⚠️ Warning Issued

👤 ${user.firstName}

Reason:
Spam Detected

Current Warnings: ${warnings}/3`
                );

                if (warnings >= 3) {

    try {

        await ctx.telegram.restrictChatMember(
            ctx.chat.id,
            user.telegramId,
            {
                permissions: {
                    can_send_messages: false,
                },
                until_date: Math.floor(Date.now() / 1000) + (10 * 60),
            }
        );

        await ctx.reply(
`🚫 ${user.firstName} has been muted for 10 minutes.

Reason:
Spam (3 Warnings)`
        );

    } catch (err) {

        console.log(err);

        await ctx.reply(
"❌ Failed to mute the user."
        );
    }
}

                return;
            }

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

            console.log("Message XP Added");
            console.log(result);

        } catch (err) {

            console.log(err);

        }

    });

};