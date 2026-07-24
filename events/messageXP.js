const User = require("../models/User");
const addXP = require("../utils/addXP");
const checkAchievements = require("../utils/checkAchievements");

module.exports = (bot) => {
    bot.on("text", async (ctx) => {
        if (ctx.message.text.startsWith("/")) return;

        const user = await User.findOne({
            telegramId: ctx.from.id,
        });

        if (!user) return;

        const now = new Date();

        if (
            user.lastMessage &&
            now - user.lastMessage < 30000
        ) {
            return;
        }

        user.lastMessage = now;
        user.dailyMessages++;
        user.messages++;

        const result = await addXP(user, 10);
        await checkAchievements(ctx, user);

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

        console.log("Message XP Added");
        console.log(result);

        if (result.leveledUp) {
            await ctx.reply(
`🎉 Congratulations ${ctx.from.first_name}!

You reached Level ${result.level}!`
            );
        }
    });
};