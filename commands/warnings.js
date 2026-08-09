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
`❌ User not found.

Usage:

Reply Method:
/warnings

Username Method:
/warnings @username`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const lastWarning = user.lastWarning
            ? new Date(user.lastWarning).toLocaleString()
            : "No warnings yet";

        const message = await ctx.reply(
`⚠️ Warning Information

👤 ${user.firstName}

Current Warnings: ${user.warnings}

Last Warning:
${lastWarning}`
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