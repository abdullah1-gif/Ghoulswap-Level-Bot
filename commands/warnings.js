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
/warnings

Username Method:
/warnings @username`
            );
        }

        const lastWarning = user.lastWarning
            ? new Date(user.lastWarning).toLocaleString()
            : "No warnings yet";

        return ctx.reply(
`⚠️ Warning Information

👤 ${user.firstName}

Current Warnings: ${user.warnings}

Last Warning:
${lastWarning}`
        );

    } catch (err) {

        console.log(err);
        ctx.reply("❌ Something went wrong.");

    }
};