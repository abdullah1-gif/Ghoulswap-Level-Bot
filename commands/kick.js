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
/kick

Username Method:
/kick @username`
            );
        }

        await ctx.telegram.banChatMember(
            ctx.chat.id,
            user.telegramId
        );

        await ctx.telegram.unbanChatMember(
            ctx.chat.id,
            user.telegramId
        );

        // Success Message
        await ctx.reply(
`👢 User Kicked

👤 ${user.firstName}

The user has been removed from the group.`
        );

        // Log
        await sendLog(
            ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

👢 Action:
User Kicked

👮 Moderator:
${ctx.from.first_name}

👤 User:
${user.firstName}

🆔 User ID:
${user.telegramId}

💬 Group:
${ctx.chat.title}

━━━━━━━━━━━━━━`
        );

    } catch (err) {

        console.log(err);

        ctx.reply(
            "❌ Failed to kick user."
        );
    }

};