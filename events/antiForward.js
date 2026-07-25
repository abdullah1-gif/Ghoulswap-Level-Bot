const User = require("../models/User");
const addWarning = require("../utils/addWarning");
const isAdminUser = require("../utils/isAdminUser");

module.exports = (bot) => {

    bot.on("message", async (ctx) => {

        try {

            if (!ctx.chat || ctx.chat.type === "private") {
                return;
            }

            if (!ctx.message.forward_origin) {
                return;
            }

            const admin = await isAdminUser(ctx);

            if (admin) return;

            const user = await User.findOne({
                telegramId: ctx.from.id,
            });

            if (!user) return;

            await ctx.deleteMessage();

            const warnings = await addWarning(user);

            await ctx.reply(
`🚫 Forwarded Message Removed

👤 ${user.firstName}

Reason:
Forwarded messages are not allowed.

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
                            Math.floor(Date.now() / 1000) + (10 * 60),
                    }
                );

                await ctx.reply(
`🔇 ${user.firstName} has been muted for 10 minutes.

Reason:
Reached 3 warnings.`
                );
            }

        } catch (err) {

            console.log(err);

        }

    });

};