const { Markup } = require("telegraf");
const deleteAfter = require("../utils/deleteAfter");

module.exports = (bot) => {

    bot.on("new_chat_members", async (ctx) => {

        for (const member of ctx.message.new_chat_members) {

            // Ignore Bots
            if (member.is_bot) continue;

            // Restrict User
            try {

                await ctx.telegram.restrictChatMember(
                    ctx.chat.id,
                    member.id,
                    {
                        use_independent_chat_permissions: true,
                        permissions: {
                            can_send_messages: false,
                            can_send_audios: false,
                            can_send_documents: false,
                            can_send_photos: false,
                            can_send_videos: false,
                            can_send_video_notes: false,
                            can_send_voice_notes: false,
                            can_send_polls: false,
                            can_send_other_messages: false,
                            can_add_web_page_previews: false,
                            can_change_info: false,
                            can_invite_users: false,
                            can_pin_messages: false,
                        },
                    }
                );

            } catch (err) {

                console.log("Restrict Error:", err);

            }

            // Welcome Message
            const message = await ctx.reply(
`👋 Welcome to Ghoulswap!

Hello ${member.first_name} 🚀

We're excited to have you join our community.

🔒 Before chatting, you must verify yourself.

👇 Press the button below to start verification.`,

                Markup.inlineKeyboard([
                    [
                        Markup.button.callback(
                            "✅ Verify",
                            "verify_start"
                        )
                    ]
                ])
            );

            // Delete Welcome + Verify button after 30 seconds
            deleteAfter(ctx, message, 30);
        }

    });

};