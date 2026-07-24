module.exports = async (ctx) => {
    try {
        const member = await ctx.telegram.getChatMember(
            ctx.chat.id,
            ctx.from.id
        );

        return (
            member.status === "administrator" ||
            member.status === "creator"
        );
    } catch (err) {
        return false;
    }
};