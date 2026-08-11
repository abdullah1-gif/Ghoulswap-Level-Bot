const removeXP = require("../utils/removeXP");
const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        // =========================
        // Admin Check
        // =========================

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {

            const message = await ctx.reply(
                "❌ Only group admins can use this command."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Arguments
        // =========================

        const args = ctx.message.text
            .trim()
            .split(/\s+/);

        let xp;

        // =========================
        // Reply Method
        // =========================

        if (ctx.message.reply_to_message) {

            if (args.length !== 2) {

                const message = await ctx.reply(
                    `Usage:

Reply Method:
Reply to a user's message:
/removexp 100

Username Method:
/removexp @username 100`
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            xp = Number(args[1]);

        }

        // =========================
        // Username Method
        // =========================

        else {

            if (args.length !== 3) {

                const message = await ctx.reply(
                    `Usage:

Reply Method:
Reply to a user's message:
/removexp 100

Username Method:
/removexp @username 100`
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            xp = Number(args[2]);
        }

        // =========================
        // Validate XP
        // =========================

        if (isNaN(xp) || xp <= 0) {

            const message = await ctx.reply(
                "❌ Invalid XP amount."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Find User
        // =========================

        const user = await findUser(ctx);

        if (!user) {

            const message = await ctx.reply(
                "❌ User not found."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Remove XP
        // =========================

        const result = await removeXP(user, xp);

        // =========================
        // Success Message
        // =========================

        let messageText = `✅ XP Removed

👤 ${user.firstName}

➖ -${xp} XP

⭐️ Level ${result.level}

⚡ XP: ${result.xp}

🏆 Total XP: ${result.totalXP}`;

        // =========================
        // Level Down
        // =========================

        if (result.leveledDown) {

            messageText += `

📉 ${user.firstName} dropped to Level ${result.level}!`;
        }

        const message = await ctx.reply(messageText);

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, errorMessage, 30);
    }

};