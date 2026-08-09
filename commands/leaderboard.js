const User = require("../models/User");
const getRole = require("../utils/getRole");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {
    try {

        const users = await User.find()
            .sort({ level: -1, totalXP: -1 })
            .limit(10);

        if (users.length === 0) {
            const message = await ctx.reply("📭 No users found.");

            deleteAfter(ctx, message, 30);
            return;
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

        const sentMessage = await ctx.reply(message);

        deleteAfter(ctx, sentMessage, 30);

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Failed to load leaderboard."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};