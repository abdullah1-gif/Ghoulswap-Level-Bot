const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");

module.exports = async (ctx) => {
    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {
            return ctx.reply("❌ Only group admins can use this command.");
        }

        const user = await findUser(ctx);

        if (!user) {
            return ctx.reply(
`❌ User not found.

Usage:

Reply Method:
/clearwarnings

Username Method:
/clearwarnings @username`
            );
        }

        user.warnings = 0;
        user.lastWarning = null;

        await user.save();

        return ctx.reply(
`✅ Warnings Cleared

👤 ${user.firstName}

Current Warnings: 0`
        );

    } catch (err) {

        console.log(err);
        ctx.reply("❌ Something went wrong.");

    }
};