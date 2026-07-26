const profileCommand = require("../commands/profile");
const rankCommand = require("../commands/rank");
const leaderboardCommand = require("../commands/leaderboard");
const dailyCommand = require("../commands/daily");

module.exports = (bot) => {

    // =========================
    // Profile
    // =========================

    bot.action("profile", async (ctx) => {

        await ctx.answerCbQuery();

        return profileCommand(ctx);

    });

    // =========================
    // Rank
    // =========================

    bot.action("rank", async (ctx) => {

        await ctx.answerCbQuery();

        return rankCommand(ctx);

    });

    // =========================
    // Leaderboard
    // =========================

    bot.action("leaderboard", async (ctx) => {

        await ctx.answerCbQuery();

        return leaderboardCommand(ctx);

    });

    // =========================
    // Daily
    // =========================

    bot.action("daily", async (ctx) => {

        await ctx.answerCbQuery();

        return dailyCommand(ctx);

    });

};