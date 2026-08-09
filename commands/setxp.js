const setXP = require("../utils/setXP");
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

        const args = ctx.message.text.trim().split(/\s+/);

        let xp;

        // ===== Reply Method =====
        if (ctx.message.reply_to_message) {

            if (args.length !== 2) {
                const message = await ctx.reply(
`Usage:

Reply Method:
/setxp 1000

Username Method:
/setxp @username 1000`
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            xp = Number(args[1]);

        } else {

            // ===== Username Method =====
            if (args.length !== 3) {
                const message = await ctx.reply(
`Usage:

Reply Method:
/setxp 1000

Username Method:
/setxp @username 1000`
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            xp = Number(args[2]);
        }

        if (isNaN(xp) || xp < 0) {
            const message = await ctx.reply(
                "❌ Invalid XP amount."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const user = await findUser(ctx);

        if (!user) {
            const message = await ctx.reply(
                "❌ User not found."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const result = await setXP(user, xp);

        const message = await ctx.reply(
`✅ XP Updated

👤 ${user.firstName}

🏆 Total XP: ${result.totalXP}

⭐️ Level: ${result.level}

⚡ Current XP: ${result.xp}`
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