module.exports = async (ctx, message) => {

    try {

        await ctx.telegram.sendMessage(
            process.env.LOG_CHAT_ID,
            message,
            {
                parse_mode: "Markdown"
            }
        );

    } catch (err) {

        console.log("❌ Log Error:", err);

    }

};