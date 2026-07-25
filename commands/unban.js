const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");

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
/unban

Username Method:
/unban @username`
            );
        }

        await ctx.telegram.unbanChatMember(
            ctx.chat.id,
            user.telegramId,
            {
                only_if_banned: true,
            }
        );

        return ctx.reply(
`✅ User Unbanned

👤 ${user.firstName}

The user can now join the group again.`
        );

    } catch (err) {

        console.log(err);

        ctx.reply(
            "❌ Failed to unban user."
        );
    }

};