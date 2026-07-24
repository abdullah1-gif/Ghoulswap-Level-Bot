const User = require("../models/User");
const { requiredXP } = require("../utils/levelSystem");

module.exports = async (ctx) => {
    try {

        const user = await User.findOne({
            telegramId: ctx.from.id
        });

        if (!user) {
            return ctx.reply("❌ Use /start first.");
        }

        const users = await User.find()
            .sort({ level: -1, xp: -1 });

        const rank =
            users.findIndex(
                u => u.telegramId === user.telegramId
            ) + 1;

        const neededXP = requiredXP(user.level);

        const percent = Math.floor(
            (user.xp / neededXP) * 100
        );

        const filled = Math.floor(percent / 10);

        const bar =
            "█".repeat(filled) +
            "░".repeat(10 - filled);

        ctx.reply(

`🏆 Ghoulswap Rank

━━━━━━━━━━━━━━

👤 ${user.firstName}

🏅 Rank: #${rank}

⭐ Level: ${user.level}

⚡ XP: ${user.xp}/${neededXP}

📈 ${bar} ${percent}%

━━━━━━━━━━━━━━`
        );

    } catch (err) {

        console.log(err);

    }
};