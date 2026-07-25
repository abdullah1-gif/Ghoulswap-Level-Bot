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
/mute 10

Username Method:
/mute @username 10`
            );
        }

        const args = ctx.message.text.trim().split(/\s+/);

        let minutes;

        if (ctx.message.reply_to_message) {

            if (args.length !== 2) {
                return ctx.reply(
                    "❌ Usage: /mute 10"
                );
            }

            minutes = Number(args[1]);

        } else {

            if (args.length !== 3) {
                return ctx.reply(
                    "❌ Usage: /mute @username 10"
                );
            }

            minutes = Number(args[2]);
        }

        if (isNaN(minutes) || minutes <= 0) {
            return ctx.reply(
                "❌ Invalid duration."
            );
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

        // Success Message
        await ctx.reply(
`🔇 User Muted

👤 ${user.firstName}

Duration:
${minutes} minute(s)`
        );

        // Log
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

        ctx.reply(
            "❌ Failed to mute user."
        );
    }

};