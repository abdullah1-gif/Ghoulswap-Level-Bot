const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");
const addWarning = require("../utils/addWarning");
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
/warn

Username Method:
/warn @username`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const warnings = await addWarning(user);

        // =========================
        // Warning Message
        // =========================

        const warningMessage = await ctx.reply(
`⚠️ Warning Issued

👤 ${user.firstName}

Reason:
Manual Warning

Current Warnings:
${warnings}/3`
        );

        deleteAfter(ctx, warningMessage, 30);


        // =========================
        // Log Warning
        // =========================

        await sendLog(
            ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

⚠️ Action:
Manual Warning

👮 Moderator:
${ctx.from.first_name}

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


        // =========================
        // Auto Mute
        // =========================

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

                const muteMessage = await ctx.reply(
`🔇 ${user.firstName} has been muted for 10 minutes.

Reason:
Reached 3 warnings.`
                );

                deleteAfter(ctx, muteMessage, 30);


                // =========================
                // Log Mute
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

Reason:
Reached 3 Warnings

⏱ Duration:
10 Minutes

━━━━━━━━━━━━━━`
                );

            } catch (err) {

                console.log(err);

                const errorMessage = await ctx.reply(
                    "❌ Failed to mute user."
                );

                deleteAfter(ctx, errorMessage, 30);
            }
        }

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, errorMessage, 30);
    }
};