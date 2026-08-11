const addXP = require("./addXP");
const achievements = require("../data/achievements");
const deleteAfter = require("./deleteAfter");

async function checkAchievements(ctx, user) {

    for (const achievement of achievements) {

        // Already unlocked
        if (user.achievements.includes(achievement.id)) {
            continue;
        }

        // Check achievement condition
        if (!achievement.check(user)) {
            continue;
        }

        // Unlock achievement
        user.achievements.push(achievement.id);

        await user.save();

        // Achievement XP reward
        const reward = await addXP(
            user,
            achievement.reward
        );

        // Achievement message
        const message = await ctx.reply(
`🏆 Achievement Unlocked!

${achievement.name}

🎁 Reward: +${achievement.reward} XP`
        );

        deleteAfter(
            ctx,
            message,
            30
        );

        // Level up message
        if (reward.leveledUp) {

            const levelMessage = await ctx.reply(
`🎉 Congratulations!

You reached Level ${reward.level}!`
            );

            deleteAfter(
                ctx,
                levelMessage,
                30
            );
        }
    }
}

module.exports = checkAchievements;