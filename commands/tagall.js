const User = require("../models/User");
const isAdmin = require("../utils/isAdmin");

module.exports = (bot) => {
  bot.command("all", async (ctx) => {
    try {
      // Sirf groups me chale
      if (ctx.chat.type === "private") {
        return ctx.reply("❌ Ye command sirf groups me use ho sakti hai.");
      }

      // Sirf admins use kar saken
      const admin = await isAdmin(ctx);
      if (!admin) {
        return ctx.reply("❌ Sirf admins ye command use kar sakte hain.");
      }

      const groupId = ctx.chat.id;

      // Command ke baad ka message
      const text = ctx.message.text.split(" ").slice(1).join(" ");

      // Sirf isi group ke users
      const users = await User.find({
        groups: groupId,
      });

      if (!users.length) {
        return ctx.reply("❌ Is group me koi user database me nahi mila.");
      }

      let message = "";

      if (text) {
        message += `📢 ${text}\n\n`;
      }

      for (const user of users) {
        if (user.telegramId === ctx.botInfo.id) continue;

        if (user.username) {
          message += `@${user.username} `;
        } else {
          message += `[${user.firstName}](tg://user?id=${user.telegramId}) `;
        }

        // Telegram message limit
        if (message.length > 3500) {
          await ctx.replyWithMarkdown(message);
          message = "";
        }
      }

      if (message.length) {
        await ctx.replyWithMarkdown(message);
      }

    } catch (err) {
      console.error(err);
      ctx.reply("❌ Tag All Error.");
    }
  });
};