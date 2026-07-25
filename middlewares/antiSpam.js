const User = require("../models/User");
const addWarning = require("../utils/addWarning");
const isAdminUser = require("../utils/isAdminUser");
const sendLog = require("../utils/sendLog");

const spamTracker = new Map();

module.exports = async (ctx, next) => {

    if (!ctx.message || !ctx.message.text) {
        return next();
    }

    if (ctx.chat.type === "private") {
        return next();
    }

    if (ctx.message.text.startsWith("/")) {
        return next();
    }

    const admin = await isAdminUser(ctx);

    if (admin) {
        return next();
    }

    const user = await User.findOne({
        telegramId: ctx.from.id,
    });

    if (!user) {
        return next();
    }

    const userId = ctx.from.id;
    const now = Date.now();

    if (!spamTracker.has(userId)) {
        spamTracker.set(userId, []);
    }

    let messages = spamTracker.get(userId);

    messages = messages.filter(
        time => now - time < 5000
    );

    messages.push(now);

    spamTracker.set(userId, messages);

    if (messages.length >= 5) {

        spamTracker.set(userId, []);

        const warnings = await addWarning(user);

        // Warning Message
        await ctx.reply(
`⚠️ Warning Issued

👤 ${user.firstName}

Reason:
Spam Detected

Current Warnings:
${warnings}/3`
        );

        // Log Warning
        await sendLog(
            ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

⚠️ Action:
Spam Warning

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
Spam (3 Warnings)`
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
Spam (3 Warnings)

⏱ Duration:
10 Minutes

━━━━━━━━━━━━━━`
                );

            } catch (err) {

                console.log("Mute Error:", err);

            }

        }

        return;
    }

    return next();

};