const User = require("../models/User");

async function findUser(ctx) {

    // ===== Reply Method =====
    if (ctx.message.reply_to_message) {
        const targetId = ctx.message.reply_to_message.from.id;

        return await User.findOne({
            telegramId: targetId,
        });
    }

    // ===== Username Method =====
    const args = ctx.message.text.trim().split(/\s+/);

    if (args.length >= 2 && args[1].startsWith("@")) {

        const username = args[1]
            .substring(1)
            .toLowerCase();

        return await User.findOne({
            username: {
                $regex: new RegExp("^" + username + "$", "i"),
            },
        });
    }

    return null;
}

module.exports = findUser;