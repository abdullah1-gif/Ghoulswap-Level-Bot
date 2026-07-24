const setXP = require("../utils/setXP");
const levelToXP = require("../utils/levelToXP");
const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");

module.exports = async (ctx) => {
    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {
            return ctx.reply("❌ Only group admins can use this command.");
        }

        const args = ctx.message.text.trim().split(/\s+/);

        let level;

        // ===== Reply Method =====
        if (ctx.message.reply_to_message) {

            if (args.length !== 2) {
                return ctx.reply(
`Usage:

Reply Method:
/setlevel 5

Username Method:
/setlevel @username 5`
                );
            }

            level = Number(args[1]);

        } else {

            // ===== Username Method =====
            if (args.length !== 3) {
                return ctx.reply(
`Usage:

Reply Method:
/setlevel 5

Username Method:
/setlevel @username 5`
                );
            }

            level = Number(args[2]);
        }

        if (isNaN(level) || level < 1) {
            return ctx.reply("❌ Invalid level.");
        }

        const user = await findUser(ctx);

        if (!user) {
            return ctx.reply("❌ User not found.");
        }

        const totalXP = levelToXP(level);

        const result = await setXP(user, totalXP);

        return ctx.reply(
`✅ Level Updated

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