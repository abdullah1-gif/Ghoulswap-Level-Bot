const addXP = require("./addXP");
const achievements = require("../data/achievements");

async function checkAchievements(ctx, user) {

    for (const achievement of achievements) {

        if (user.achievements.includes(achievement.id)) {
            continue;
        }

        if (!achievement.check(user)) {
            continue;
        }

        user.achievements.push(achievement.id);

        await user.save();

        const reward = await addXP(user, achievement.reward);

        await ctx.reply(
`🏆 Achievement Unlocked!

${achievement.name}

🎁 Reward: +${achievement.reward} XP`
        );

        if (reward.leveledUp) {
            await ctx.reply(
`🎉 Congratulations!

You reached Level ${reward.level}!`
            );
        }
    }
}

module.exports = checkAchievements;