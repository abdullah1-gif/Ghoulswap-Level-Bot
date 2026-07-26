const { Markup } = require("telegraf");

module.exports = Markup.inlineKeyboard([

    [

        Markup.button.callback(
            "👤 Profile",
            "profile"
        ),

        Markup.button.callback(
            "🏆 Rank",
            "rank"
        ),

    ],

    [

        Markup.button.callback(
            "🥇 Leaderboard",
            "leaderboard"
        ),

        Markup.button.callback(
            "🎁 Daily",
            "daily"
        ),

    ],

]);