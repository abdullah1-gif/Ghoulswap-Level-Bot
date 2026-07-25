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
/unban

Username Method:
/unban @username`
            );
        }

        await ctx.telegram.unbanChatMember(
            ctx.chat.id,
            user.telegramId,
            {
                only_if_banned: true,
            }
        );

        // Success Message
        await ctx.reply(
`✅ User Unbanned

👤 ${user.firstName}

The user can now join the group again.`
        );

        // Log
        await sendLog(
            ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

✅ Action:
User Unbanned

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
            "❌ Failed to unban user."
        );
    }

};