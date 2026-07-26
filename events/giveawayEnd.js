const Giveaway = require("../models/Giveaway");
const pickWinner = require("../utils/pickWinner");
const giveawayMessage = require("../utils/giveawayMessage");

module.exports = (bot) => {

    setInterval(async () => {

        try {

            const giveaways = await Giveaway.find({

                ended: false,

                endAt: {
                    $lte: new Date()
                }

            });

            for (const giveaway of giveaways) {

                // =========================
                // Pick Winner
                // =========================

                const winners = pickWinner(
                    giveaway.participants,
                    giveaway.winners
                );

                let winnerText = "No valid participants.";

                if (winners.length > 0) {

                    winnerText = winners.map(user => {

                        if (user.username) {

                            return `🥇 @${user.username}`;

                        }

                        return `🥇 [${user.firstName}](tg://user?id=${user.telegramId})`;

                    }).join("\n");

                }

                // =========================
                // End Giveaway
                // =========================

                giveaway.ended = true;

                await giveaway.save();

                // =========================
                // Edit Original Giveaway
                // =========================

                const giveawayCard = giveawayMessage(
                    giveaway,
                    winnerText
                );

                await bot.telegram.editMessageText(

                    giveaway.chatId,

                    giveaway.messageId,

                    undefined,

                    giveawayCard.text,

                    giveawayCard.extra

                );

                // =========================
                // Winner Announcement
                // =========================


            }

        } catch (err) {

            console.log("Giveaway End Error:");
            console.log(err);

        }

    }, 30000);

};