const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    const message = await ctx.reply("🏓 Pong!");

    deleteAfter(ctx, message, 30);

};