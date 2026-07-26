const { Markup } = require("telegraf");

module.exports = async (ctx) => {

    if (ctx.chat.type === "private") {
        return ctx.reply(
            "❌ This command can only be used in groups."
        );
    }

    await ctx.reply(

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

};