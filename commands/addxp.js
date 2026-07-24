const User = require("../models/User");
const addXP = require("../utils/addXP");
const checkAdmin = require("../utils/isAdmin");

module.exports = async (ctx) => {
    try {
        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {
            return ctx.reply("❌ Only group admins can use this command.");
        }

        // ===== Reply Method =====
        if (ctx.message.reply_to_message) {

            const targetId = ctx.message.reply_to_message.from.id;

            const args = ctx.message.text.split(" ");

            if (args.length != 2) {
                return ctx.reply(
                    "Usage:\nReply to a user's message and type:\n/addxp 100"
                );
            }

            const xp = Number(args[1]);

if (isNaN(xp)) {
    return ctx.reply("❌ Invalid XP amount.");
}

const user = await User.findOne({
    telegramId: targetId,
});

if (!user) {
    return ctx.reply("❌ User not registered.");
}

const result = await addXP(user, xp);

let message = `✅ XP Added

👤 ${user.firstName}

➕ +${xp} XP

⭐️ Level ${result.level}`;

if (result.leveledUp) {
    message += `

🎉 Congratulations!

${user.firstName} reached Level ${result.level}!`;
}

return ctx.reply(message);
        }

        // Username support next step
        return ctx.reply(
            "❌ Reply to a user's message and use:\n\n/addxp 100"
        );

    } catch (err) {
        console.log(err);
        ctx.reply("❌ Something went wrong.");
    }
};