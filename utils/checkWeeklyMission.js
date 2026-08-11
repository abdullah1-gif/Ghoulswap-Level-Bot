const missions = require("../data/missions");
const addXP = require("./addXP");
const deleteAfter = require("./deleteAfter");

function getWeekNumber(date) {

    const firstDay = new Date(
        date.getFullYear(),
        0,
        1
    );

    const days = Math.floor(
        (date - firstDay) /
        (24 * 60 * 60 * 1000)
    );

    return Math.floor(days / 7);
}

module.exports = async (ctx, user) => {

    try {

        const now = new Date();

        // =========================
        // Weekly Reset
        // =========================

        if (
            getWeekNumber(now) !==
            getWeekNumber(user.lastWeeklyReset)
        ) {

            user.weeklyMessages = 0;
            user.weeklyMissionClaimed = false;
            user.lastWeeklyReset = now;

            await user.save();
        }

        // =========================
        // Check Missions
        // =========================

        for (const mission of missions) {

            // Already completed
            if (user.weeklyMissionClaimed) {
                continue;
            }

            // Target not reached
            if (
                user.weeklyMessages <
                mission.target
            ) {
                continue;
            }

            // Mark completed
            user.weeklyMissionClaimed = true;

            await user.save();

            // Give reward
            const result = await addXP(
                user,
                mission.reward
            );

            // =========================
            // Completion Message
            // =========================

            let messageText =
`🎉 Weekly Mission Completed!

${mission.name}

🏆 Reward: +${mission.reward} XP`;

            if (result.leveledUp) {

                messageText +=
`

🎊 Congratulations!

You reached Level ${result.level}!`;
            }

            const message = await ctx.reply(
                messageText
            );

            // Delete after 30 seconds
            deleteAfter(
                ctx,
                message,
                30
            );
        }

    } catch (err) {

        console.log(
            "Weekly Mission Error:",
            err
        );

    }
};