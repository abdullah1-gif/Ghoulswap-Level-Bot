const removeXP = require("../utils/removeXP");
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
Reply to a user's message:
/removexp 100

Username Method:
/removexp @username 100`
                );
            }

            xp = Number(args[1]);

        } else {

            // ===== Username Method =====
            if (args.length !== 3) {
                return ctx.reply(
`Usage:

Reply Method:
Reply to a user's message:
/removexp 100

Username Method:
/removexp @username 100`
                );
            }

            xp = Number(args[2]);
        }

        if (isNaN(xp) || xp <= 0) {
            return ctx.reply("❌ Invalid XP amount.");
        }

        const user = await findUser(ctx);

        if (!user) {
            return ctx.reply("❌ User not found.");
        }

        const result = await removeXP(user, xp);

        let message = `✅ XP Removed

👤 ${user.firstName}

➖ -${xp} XP

⭐️ Level ${result.level}

⚡ XP: ${result.xp}

🏆 Total XP: ${result.totalXP}`;

        if (result.leveledDown) {
            message += `

📉 ${user.firstName} dropped to Level ${result.level}!`;
        }

        return ctx.reply(message);

    } catch (err) {
        console.log(err);
        ctx.reply("❌ Something went wrong.");
    }
};