const { Markup } = require("telegraf");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    if (ctx.chat.type === "private") {

        const message = await ctx.reply(
            "❌ This command can only be used in groups."
        );

        deleteAfter(ctx, message, 30);
        return;
    }

    const message = await ctx.reply(
`✅ Verification System

Press the button below to verify yourself.

After verification you will gain access to the community.`,

        Markup.inlineKeyboard([

            [
                Markup.button.callback(
                    "✅ Verify",
                    "verify_start"
                )
            ]

        ])
    );

    deleteAfter(ctx, message, 30);

};