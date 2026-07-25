const missions = require("../data/missions");
const addXP = require("./addXP");

function getWeekNumber(date) {
    const firstDay = new Date(date.getFullYear(), 0, 1);
    const days = Math.floor((date - firstDay) / (24 * 60 * 60 * 1000));

    return Math.floor(days / 7);
}

module.exports = async (ctx, user) => {

    const now = new Date();

    // Weekly Reset
    if (
        getWeekNumber(now) !==
        getWeekNumber(user.lastWeeklyReset)
    ) {
        user.weeklyMessages = 0;
        user.weeklyMissionClaimed = false;
        user.lastWeeklyReset = now;

        await user.save();
    }

    for (const mission of missions) {

        if (user.weeklyMissionClaimed)
            continue;

        if (user.weeklyMessages < mission.target)
            continue;

        user.weeklyMissionClaimed = true;

        await user.save();

        const result = await addXP(user, mission.reward);

        let message =
`🎉 Weekly Mission Completed!

${mission.name}

🏆 Reward: +${mission.reward} XP`;

        if (result.leveledUp) {

            message += `

🎊 Congratulations!

You reached Level ${result.level}!`;
        }

        await ctx.reply(message);
    }

};