const { Markup } = require("telegraf");
const Verification = require("../models/Verification");
const sendLog = require("../utils/sendLog");
const deleteAfter = require("../utils/deleteAfter");

module.exports = (bot) => {

    // =========================
    // Verify Button
    // =========================

    bot.action("verify_start", async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const verification = await Verification.findOne({
                telegramId: ctx.from.id,
            });

            if (verification && verification.verified) {

                const message = await ctx.reply(
                    "✅ You are already verified."
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            const num1 = Math.floor(Math.random() * 10) + 1;
            const num2 = Math.floor(Math.random() * 10) + 1;

            const answer = num1 + num2;

            const options = [
                answer,
                answer + 2,
                answer - 1,
                answer + 4
            ].sort(() => Math.random() - 0.5);

            const message = await ctx.reply(
`🤖 Human Verification

Please solve the captcha.

${num1} + ${num2} = ?`,

                Markup.inlineKeyboard(

                    options.map(option => [

                        Markup.button.callback(
                            option.toString(),
                            `captcha_${answer}_${option}`
                        )

                    ])

                )
            );

            // Delete captcha after 30 seconds
            deleteAfter(ctx, message, 30);

        } catch (err) {

            console.log(err);

        }

    });


    // =========================
    // Captcha Handler
    // =========================

    bot.action(/^captcha_(\d+)_(\d+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const correct = Number(ctx.match[1]);
            const selected = Number(ctx.match[2]);

            if (correct !== selected) {

                const message = await ctx.reply(
`❌ Wrong answer!

Press the Verify button again to retry.`
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            let verification = await Verification.findOne({
                telegramId: ctx.from.id,
            });

            if (!verification) {

                verification = new Verification({
                    telegramId: ctx.from.id,
                });

            }

            verification.verified = true;
            verification.verifiedAt = new Date();

            await verification.save();


            // =========================
            // Auto Unrestrict
            // =========================

            try {

                await ctx.telegram.restrictChatMember(
                    ctx.chat.id,
                    ctx.from.id,
                    {
                        use_independent_chat_permissions: true,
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

                console.log(
                    `✅ User Unrestricted: ${ctx.from.id}`
                );

            } catch (err) {

                console.log("❌ Unrestrict Error:");
                console.log(err);

            }


            // =========================
            // Verification Success
            // =========================

            const message = await ctx.reply(
`✅ Verification Successful!

Welcome to the community, ${ctx.from.first_name}.

Use /start to get started.`
            );

            deleteAfter(ctx, message, 30);


            // =========================
            // Verification Log
            // =========================

            await sendLog(
                ctx,
`📋 Verification Log

━━━━━━━━━━━━━━

✅ Action:
User Verified

👤 User:
${ctx.from.first_name}

🆔 User ID:
${ctx.from.id}

💬 Group:
${ctx.chat.title}

━━━━━━━━━━━━━━`
            );

        } catch (err) {

            console.log(err);

        }

    });

};