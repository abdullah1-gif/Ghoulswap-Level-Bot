const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");
const sendLog = require("../utils/sendLog");

module.exports = async (ctx) => {

    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {
            return ctx.reply(
                "❌ Only group admins can use this command."
            );
        }

        const user = await findUser(ctx);

        if (!user) {
            return ctx.reply(
`❌ User not found.

Usage:

Reply Method:
/unwarn

Username Method:
/unwarn @username`
            );
        }

        if (user.warnings <= 0) {
            return ctx.reply(
`ℹ️ ${user.firstName} has no warnings.`
            );
        }

        user.warnings--;

        await user.save();

        // Success Message
        await ctx.reply(
`✅ Warning Removed

👤 ${user.firstName}

Current Warnings:
${user.warnings}/3`
        );

        // Log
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

        ctx.reply(
            "❌ Something went wrong."
        );
    }

};