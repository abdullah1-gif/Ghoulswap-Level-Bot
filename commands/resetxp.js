const resetXP = require("../utils/resetXP");
const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {
    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {
            const message = await ctx.reply(
                "❌ Only group admins can use this command."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const user = await findUser(ctx);

        if (!user) {
            const message = await ctx.reply(
`Usage:

Reply Method:
/resetxp

Username Method:
/resetxp @username`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const result = await resetXP(user);

        const message = await ctx.reply(
`✅ XP Reset Successfully

👤 ${user.firstName}

⭐️ Level: ${result.level}

⚡ Current XP: ${result.xp}

🏆 Total XP: ${result.totalXP}`
        );

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};