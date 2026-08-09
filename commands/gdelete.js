const Giveaway = require("../models/Giveaway");
const checkAdmin = require("../utils/isAdmin");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {

            const message = await ctx.reply(
                "❌ Only group admins can use this command."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const args = ctx.message.text.split(" ");

        if (args.length < 2) {

            const message = await ctx.reply(
`❌ Usage:

/gdelete GiveawayID`
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        const giveawayId = args[1];

        const giveaway = await Giveaway.findById(giveawayId);

        if (!giveaway) {

            const message = await ctx.reply(
                "❌ Giveaway not found."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Delete Giveaway Message
        // =========================

        try {

            await ctx.telegram.deleteMessage(
                giveaway.chatId,
                giveaway.messageId
            );

        } catch (err) {

            console.log(
                "Delete Message Error:",
                err
            );

        }

        // =========================
        // Delete Database Record
        // =========================

        await Giveaway.findByIdAndDelete(
            giveawayId
        );

        // =========================
        // Success Message
        // =========================

        const message = await ctx.reply(
`🗑 Giveaway Deleted Successfully!

🎁 Prize:
${giveaway.prize}`
        );

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.log(err);

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(ctx, message, 30);
    }

};