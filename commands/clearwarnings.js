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
/clearwarnings

Username Method:
/clearwarnings @username`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        user.warnings = 0;
        user.lastWarning = null;

        await user.save();

        const successMessage = await ctx.reply(
`✅ Warnings Cleared

👤 ${user.firstName}

Current Warnings: 0`
        );

        deleteAfter(ctx, successMessage, 30);

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};