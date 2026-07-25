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
/ban

Username Method:
/ban @username`
            );
        }

        await ctx.telegram.banChatMember(
            ctx.chat.id,
            user.telegramId
        );

        return ctx.reply(
`🚫 User Banned

👤 ${user.firstName}

The user has been permanently banned from the group.`
        );

    } catch (err) {

        console.log(err);

        ctx.reply(
            "❌ Failed to ban user."
        );
    }

};