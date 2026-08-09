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
/unban

Username Method:
/unban @username`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        await ctx.telegram.unbanChatMember(
            ctx.chat.id,
            user.telegramId,
            {
                only_if_banned: true,
            }
        );

        // =========================
        // Success Message
        // =========================

        const successMessage = await ctx.reply(
`✅ User Unbanned

👤 ${user.firstName}

The user can now join the group again.`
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

        const errorMessage = await ctx.reply(
            "❌ Failed to unban user."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};