const User = require("../models/User");
const achievements = require("../data/achievements");

module.exports = async (ctx) => {

    try {

        const user = await User.findOne({
            telegramId: ctx.from.id,
        });

        if (!user) {
            return ctx.reply("❌ Use /start first.");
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

        return ctx.reply(
`🏆 Ghoulswap Achievements

━━━━━━━━━━━━━━

✅ Unlocked

${unlocked}

━━━━━━━━━━━━━━

🔒 Locked

${locked}`
        );

    } catch (err) {
        console.log(err);
        ctx.reply("❌ Something went wrong.");
    }

};