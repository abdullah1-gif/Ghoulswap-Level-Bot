const User = require("../models/User");
const achievements = require("../data/achievements");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        const user = await User.findOne({
            telegramId: ctx.from.id,
        });

        if (!user) {
            const message = await ctx.reply("❌ Use /start first.");
            deleteAfter(ctx, message, 30);
            return;
        }

        let unlocked = "";
        let locked = "";

        for (const achievement of achievements) {

            if (user.achievements.includes(achievement.id)) {
                unlocked += `✅ ${achievement.name}\n`;
            } else {
                locked += `🔒 ${achievement.name}\n`;
            }
        }

        if (!unlocked) unlocked = "None\n";
        if (!locked) locked = "None\n";

        const message = await ctx.reply(
`🏆 Ghoulswap Achievements

━━━━━━━━━━━━━━

✅ Unlocked

${unlocked}

━━━━━━━━━━━━━━

🔒 Locked

${locked}`
        );

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.log(err);

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, message, 30);
    }
};