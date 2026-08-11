const GroupMember = require("../models/GroupMember");

async function findUser(ctx) {

    // This command must be used inside a group
    if (
        ctx.chat.type !== "group" &&
        ctx.chat.type !== "supergroup"
    ) {
        return null;
    }

    const groupId = ctx.chat.id;

    // =========================
    // Reply Method
    // =========================

    if (ctx.message.reply_to_message) {

        const targetId =
            ctx.message.reply_to_message.from.id;

        return await GroupMember.findOne({
            groupId: groupId,
            telegramId: targetId,
        });
    }

    // =========================
    // Username Method
    // =========================

    const args =
        ctx.message.text.trim().split(/\s+/);

    if (
        args.length >= 2 &&
        args[1].startsWith("@")
    ) {

        const username =
            args[1].substring(1);

        return await GroupMember.findOne({
            groupId: groupId,
            username: {
                $regex:
                    new RegExp(
                        "^" + username + "$",
                        "i"
                    ),
            },
        });
    }

    return null;
}

module.exports = findUser;