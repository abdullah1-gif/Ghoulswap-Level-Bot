const User = require("../models/User");
const mainMenu = require("../keyboards/mainMenu");

module.exports = async (ctx) => {

    try {

        let user = await User.findOne({

            telegramId: ctx.from.id,

        });

        if (!user) {

            user = await User.create({

                telegramId: ctx.from.id,

                username: ctx.from.username || "",

                firstName: ctx.from.first_name || "",

                lastName: ctx.from.last_name || "",

            });

        }

        return ctx.reply(

`👻 Welcome to Ghoulswap Level Bot!

Level up by chatting in the community, earn XP, climb the leaderboard, and unlock rewards.

Choose an option below 👇`,

            mainMenu

        );

    } catch (err) {

        console.error(err);

        ctx.reply(
            "❌ Something went wrong."
        );

    }

};