const Giveaway = require("../models/Giveaway");
const checkAdmin = require("../utils/isAdmin");

module.exports = async (ctx) => {

    try {

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {

            return ctx.reply(
                "❌ Only group admins can use this command."
            );

        }

        const args = ctx.message.text.split(" ");

        if (args.length < 2) {

            return ctx.reply(

`❌ Usage:

/gdelete GiveawayID`

            );

        }

        const giveawayId = args[1];

        const giveaway = await Giveaway.findById(giveawayId);

        if (!giveaway) {

            return ctx.reply(
                "❌ Giveaway not found."
            );

        }

        // Delete Giveaway Message

        try {

            await ctx.telegram.deleteMessage(
                giveaway.chatId,
                giveaway.messageId
            );

        } catch (err) {

            console.log("Delete Message Error:", err);

        }

        // Delete Database Record

        await Giveaway.findByIdAndDelete(
            giveawayId
        );

        return ctx.reply(

`🗑 Giveaway Deleted Successfully!

🎁 Prize:
${giveaway.prize}`

        );

    } catch (err) {

        console.log(err);

        ctx.reply(
            "❌ Something went wrong."
        );

    }

};