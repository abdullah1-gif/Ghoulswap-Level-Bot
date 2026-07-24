const resetXP = require("../utils/resetXP");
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
`Usage:

Reply Method:
/resetxp

Username Method:
/resetxp @username`
            );
        }

        const result = await resetXP(user);

        return ctx.reply(
`✅ XP Reset Successfully

👤 ${user.firstName}

⭐️ Level: ${result.level}

⚡ Current XP: ${result.xp}

🏆 Total XP: ${result.totalXP}`
        );

    } catch (err) {
        console.log(err);
        ctx.reply("❌ Something went wrong.");
    }
};