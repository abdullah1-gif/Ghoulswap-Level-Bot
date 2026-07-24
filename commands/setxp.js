const setXP = require("../utils/setXP");
const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");

module.exports = async (ctx) => {
    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {
            return ctx.reply("❌ Only group admins can use this command.");
        }

        const args = ctx.message.text.trim().split(/\s+/);

        let xp;

        // ===== Reply Method =====
        if (ctx.message.reply_to_message) {

            if (args.length !== 2) {
                return ctx.reply(
`Usage:

Reply Method:
/setxp 1000

Username Method:
/setxp @username 1000`
                );
            }

            xp = Number(args[1]);

        } else {

            // ===== Username Method =====
            if (args.length !== 3) {
                return ctx.reply(
`Usage:

Reply Method:
/setxp 1000

Username Method:
/setxp @username 1000`
                );
            }

            xp = Number(args[2]);
        }

        if (isNaN(xp) || xp < 0) {
            return ctx.reply("❌ Invalid XP amount.");
        }

        const user = await findUser(ctx);

        if (!user) {
            return ctx.reply("❌ User not found.");
        }

        const result = await setXP(user, xp);

        return ctx.reply(
`✅ XP Updated

👤 ${user.firstName}

🏆 Total XP: ${result.totalXP}

⭐️ Level: ${result.level}

⚡ Current XP: ${result.xp}`
        );

    } catch (err) {
        console.log(err);
        ctx.reply("❌ Something went wrong.");
    }
};