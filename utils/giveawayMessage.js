const { Markup } = require("telegraf");

module.exports = (giveaway, winnerText = null) => {

    const ended = giveaway.ended;

    return {

        text: ended ?

`🔴 *GHOULSWAP GIVEAWAY ENDED*

━━━━━━━━━━━━━━

🎁 *Prize*
${giveaway.prize}

🏆 *Winner(s)*

${winnerText || "No Winners"}

👥 *Entries*
${giveaway.participants.length}

━━━━━━━━━━━━━━`

:

`🎉 *GHOULSWAP GIVEAWAY*

━━━━━━━━━━━━━━

🎁 *Prize*
${giveaway.prize}

🏆 *Winners*
${giveaway.winners}

⏳ *Ends*
${new Date(giveaway.endAt).toLocaleString()}

👥 *Entries*
${giveaway.participants.length}

━━━━━━━━━━━━━━

Press the button below to participate.`,

        extra: ended ?

        {
            parse_mode: "Markdown"
        }

        :

        {

            parse_mode: "Markdown",

            ...Markup.inlineKeyboard([

                [

                    Markup.button.callback(
                        "🎉 Join Giveaway",
                        `giveaway_join_${giveaway._id}`
                    )

                ]

            ])

        }

    };

};