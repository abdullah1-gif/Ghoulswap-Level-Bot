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
/mute 10

Username Method:
/mute @username 10`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const args = ctx.message.text.trim().split(/\s+/);

        let minutes;

        if (ctx.message.reply_to_message) {

            if (args.length !== 2) {
                const message = await ctx.reply(
                    "❌ Usage: /mute 10"
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            minutes = Number(args[1]);

        } else {

            if (args.length !== 3) {
                const message = await ctx.reply(
                    "❌ Usage: /mute @username 10"
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            minutes = Number(args[2]);
        }

        if (isNaN(minutes) || minutes <= 0) {
            const message = await ctx.reply(
                "❌ Invalid duration."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        await ctx.telegram.restrictChatMember(
            ctx.chat.id,
            user.telegramId,
            {
                permissions: {
                    can_send_messages: false,
                },
                until_date:
                    Math.floor(Date.now() / 1000) +
                    (minutes * 60),
            }
        );

        // =========================
        // Success Message
        // =========================

        const successMessage = await ctx.reply(
`🔇 User Muted

👤 ${user.firstName}

Duration:
${minutes} minute(s)`
        );

        deleteAfter(ctx, successMessage, 30);


        // =========================
        // Moderation Log
        // =========================

        await sendLog(
            ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

🔇 Action:
User Muted

👮 Moderator:
${ctx.from.first_name}

👤 User:
${user.firstName}

🆔 User ID:
${user.telegramId}

💬 Group:
${ctx.chat.title}

⏱ Duration:
${minutes} minute(s)

━━━━━━━━━━━━━━`
        );

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Failed to mute user."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};