module.exports = (ctx, message, seconds = 30) => {
    if (!message || !message.message_id) return;

    setTimeout(async () => {
        try {
            await ctx.telegram.deleteMessage(
                ctx.chat.id,
                message.message_id
            );
        } catch (err) {
            // Message already deleted or bot doesn't have permission
        }
    }, seconds * 1000);
};