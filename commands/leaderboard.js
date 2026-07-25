const User = require("../models/User");
const getRole = require("../utils/getRole");

module.exports = async (ctx) => {
    try {

        const users = await User.find()
            .sort({ level: -1, totalXP: -1 })
            .limit(10);

        if (users.length === 0) {
            return ctx.reply("📭 No users found.");
        }

        let message = `🏆 Ghoulswap Leaderboard

━━━━━━━━━━━━━━

`;

        users.forEach((user, index) => {

            let position;

            switch (index) {
                case 0:
                    position = "🥇";
                    break;
                case 1:
                    position = "🥈";
                    break;
                case 2:
                    position = "🥉";
                    break;
                default:
                    position = `${index + 1}.`;
            }

            const role = getRole(user.level);

            message += `${position} ${user.firstName}

👑 ${role}
⭐ Level: ${user.level}
🏆 Total XP: ${user.totalXP}

━━━━━━━━━━━━━━

`;

        });

        return ctx.reply(message);

    } catch (err) {
        console.log(err);
        ctx.reply("❌ Failed to load leaderboard.");
    }
};