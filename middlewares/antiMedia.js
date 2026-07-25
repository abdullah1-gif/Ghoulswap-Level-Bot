const User = require("../models/User");
const addWarning = require("../utils/addWarning");
const isAdminUser = require("../utils/isAdminUser");
const sendLog = require("../utils/sendLog");

module.exports = async (ctx, next) => {

    if (!ctx.message) {
        return next();
    }

    if (ctx.chat.type === "private") {
        return next();
    }

    const admin = await isAdminUser(ctx);

    if (admin) {
        return next();
    }

    const msg = ctx.message;

    const isMedia =
        msg.photo ||
        msg.video ||
        msg.animation ||
        msg.sticker ||
        msg.document ||
        msg.voice ||
        msg.audio ||
        msg.video_note;

    if (!isMedia) {
        return next();
    }

    const user = await User.findOne({
        telegramId: ctx.from.id,
    });

    if (!user) {
        return next();
    }

    try {

        await ctx.deleteMessage();

    } catch (err) {

        console.log("Delete Error:", err);

    }

    const warnings = await addWarning(user);

    // Warning Message
    await ctx.reply(
`🚫 Media Removed

👤 ${user.firstName}

Reason:
Media messages are not allowed.

Current Warnings:
${warnings}/3`
    );

    // Log Media Delete
    await sendLog(
        ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

🖼 Action:
Media Removed

👤 User:
${user.firstName}

🆔 User ID:
${user.telegramId}

💬 Group:
${ctx.chat.title}

⚠️ Warnings:
${warnings}/3

━━━━━━━━━━━━━━`
    );

    // Auto Mute
    if (warnings >= 3) {

        try {

            await ctx.telegram.restrictChatMember(
                ctx.chat.id,
                user.telegramId,
                {
                    permissions: {
                        can_send_messages: false,
                    },
                    until_date:
                        Math.floor(Date.now() / 1000) + (10 * 60),
                }
            );

            await ctx.reply(
`🔇 ${user.firstName} has been muted for 10 minutes.

Reason:
Reached 3 warnings.`
            );

            // Log Mute
            await sendLog(
                ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

🔇 Action:
User Muted

👤 User:
${user.firstName}

🆔 User ID:
${user.telegramId}

💬 Group:
${ctx.chat.title}

Reason:
Reached 3 Warnings

⏱ Duration:
10 Minutes

━━━━━━━━━━━━━━`
            );

        } catch (err) {

            console.log("Mute Error:", err);

        }

    }

};