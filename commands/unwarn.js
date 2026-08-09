const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");
const sendLog = require("../utils/sendLog");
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
/unwarn

Username Method:
/unwarn @username`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        if (user.warnings <= 0) {
            const message = await ctx.reply(
                `ℹ️ ${user.firstName} has no warnings.`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        user.warnings--;

        await user.save();

        // =========================
        // Success Message
        // =========================

        const successMessage = await ctx.reply(
`✅ Warning Removed

👤 ${user.firstName}

Current Warnings:
${user.warnings}/3`
        );

        deleteAfter(ctx, successMessage, 30);


        // =========================
        // Moderation Log
        // =========================

        await sendLog(
            ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

✅ Action:
Warning Removed

👮 Moderator:
${ctx.from.first_name}

👤 User:
${user.firstName}

🆔 User ID:
${user.telegramId}

💬 Group:
${ctx.chat.title}

⚠️ Current Warnings:
${user.warnings}/3

━━━━━━━━━━━━━━`
        );

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};