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
/unmute

Username Method:
/unmute @username`
            );
        }

        await ctx.telegram.restrictChatMember(
            ctx.chat.id,
            user.telegramId,
            {
                permissions: {
                    can_send_messages: true,
                    can_send_audios: true,
                    can_send_documents: true,
                    can_send_photos: true,
                    can_send_videos: true,
                    can_send_video_notes: true,
                    can_send_voice_notes: true,
                    can_send_polls: true,
                    can_send_other_messages: true,
                    can_add_web_page_previews: true,
                    can_change_info: false,
                    can_invite_users: true,
                    can_pin_messages: false,
                },
            }
        );

        // Success Message
        await ctx.reply(
`🔊 User Unmuted

👤 ${user.firstName}

The user can now send messages again.`
        );

        // Log
        await sendLog(
            ctx,
`📋 Moderation Log

━━━━━━━━━━━━━━

🔊 Action:
User Unmuted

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

        ctx.reply(
            "❌ Failed to unmute user."
        );
    }

};