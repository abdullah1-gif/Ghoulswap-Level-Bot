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
/kick

Username Method:
/kick @username`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        await ctx.telegram.banChatMember(
            ctx.chat.id,
            user.telegramId
        );

        await ctx.telegram.unbanChatMember(
            ctx.chat.id,
            user.telegramId
        );

        // =========================
        // Success Message
        // =========================

        const successMessage = await ctx.reply(
`👢 User Kicked

👤 ${user.firstName}

The user has been removed from the group.`
        );

        deleteAfter(ctx, successMessage, 30);


        // =========================
        // Moderation Log
        // =========================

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

        const errorMessage = await ctx.reply(
            "❌ Failed to kick user."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};