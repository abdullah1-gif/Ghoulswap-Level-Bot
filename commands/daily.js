const User = require("../models/User");
const addXP = require("../utils/addXP");
const checkDailyStreak = require("../utils/checkDailyStreak");

module.exports = async (ctx) => {
    try {

        const user = await User.findOne({
            telegramId: ctx.from.id
        });

        if (!user) {
            return ctx.reply("❌ Use /start first.");
        }

        const now = new Date();

        if (user.lastDaily) {

            const diff = now - user.lastDaily;
            const cooldown = 24 * 60 * 60 * 1000;

            if (diff < cooldown) {

                const remaining = cooldown - diff;

                const hours = Math.floor(
                    remaining / (1000 * 60 * 60)
                );

                const minutes = Math.floor(
                    (remaining % (1000 * 60 * 60)) / (1000 * 60)
                );

                return ctx.reply(
`⏳ Daily reward already claimed.

Come back in:

${hours}h ${minutes}m`
                );
            }
        }

        // Add XP using utility
        checkDailyStreak(user);

        const result = await addXP(user, 50);

       if (result.leveledUp) {
    return ctx.reply(
`🎉 Daily Reward Claimed!

⭐ +50 XP

🔥 Current Streak: ${user.dailyStreak} Day(s)

🎊 Congratulations!

You reached Level ${result.level}!`
    );
}

     return ctx.reply(
`🎁 Daily Reward Claimed!

⭐ +50 XP

🔥 Current Streak: ${user.dailyStreak} Day(s)

Come back tomorrow 🚀`
);

    } catch (err) {
        console.log(err);
        ctx.reply("❌ Something went wrong.");
    }
};