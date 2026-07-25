const User = require("../models/User");
const addWarning = require("../utils/addWarning");
const isAdminUser = require("../utils/isAdminUser");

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

        await ctx.reply(
`⚠️ Warning Issued

👤 ${user.firstName}

Reason:
Spam Detected

Current Warnings:
${warnings}/3`
        );

        if (warnings >= 3) {

            await ctx.telegram.restrictChatMember(
                ctx.chat.id,
                user.telegramId,
                {
                    permissions: {
                        can_send_messages: false,
                    },
                    until_date:
                        Math.floor(Date.now()/1000) + (10 * 60),
                }
            );

            await ctx.reply(
`🔇 ${user.firstName} has been muted for 10 minutes.`
            );
        }

        return;
    }

    return next();

};