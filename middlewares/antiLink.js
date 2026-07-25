const User = require("../models/User");
const addWarning = require("../utils/addWarning");
const isAdminUser = require("../utils/isAdminUser");

const linkRegex =
    /(https?:\/\/|www\.|t\.me\/|telegram\.me\/)/i;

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

    if (!linkRegex.test(ctx.message.text)) {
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

    await ctx.reply(
`🚫 Link Removed

👤 ${user.firstName}

Reason:
External links are not allowed.

Current Warnings:
${warnings}/3`
    );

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

        } catch (err) {

            console.log("Mute Error:", err);

        }
    }

};