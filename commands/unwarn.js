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
/unwarn

Username Method:
/unwarn @username`
            );
        }

        if (user.warnings <= 0) {
            return ctx.reply(
`ℹ️ ${user.firstName} has no warnings.`
            );
        }

        user.warnings--;

        await user.save();

        return ctx.reply(
`✅ Warning Removed

👤 ${user.firstName}

Current Warnings:
${user.warnings}/3`
        );

    } catch (err) {

        console.log(err);

        ctx.reply(
            "❌ Something went wrong."
        );
    }

};