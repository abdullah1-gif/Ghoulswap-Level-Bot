const User = require("../models/User");
const isAdmin = require("../utils/isAdmin");

module.exports = (bot) => {
  bot.command("all", async (ctx) => {

    console.log("✅ /all command received");

    try {

      // Sirf groups me chale
      if (ctx.chat.type === "private") {
        return ctx.reply("❌ Ye command sirf groups me use ho sakti hai.");
      }

      console.log("Chat Type:", ctx.chat.type);

      // Admin Check
      const admin = await isAdmin(ctx);

      console.log("Admin Check:", admin);

      if (!admin) {
        return ctx.reply("❌ Sirf admins ye command use kar sakte hain.");
      }

      const groupId = ctx.chat.id;

      console.log("Group ID:", groupId);

      // Command ke baad ka text
      const text = ctx.message.text.split(" ").slice(1).join(" ");

      // Database se users
      const users = await User.find({
        groups: groupId,
      });

      console.log("Users Found:", users.length);

      if (users.length === 0) {
        return ctx.reply("❌ Is group me koi user database me nahi mila.");
      }

      let message = "";

      if (text) {
        message += `📢 ${text}\n\n`;
      }

      users.forEach((user) => {

        console.log(
          "User:",
          user.firstName,
          user.username,
          user.telegramId
        );

        if (user.username) {
          message += `@${user.username} `;
        } else {
          message += `<a href="tg://user?id=${user.telegramId}">${user.firstName}</a> `;
        }

      });

      console.log("Final Message:");
      console.log(message);

      await ctx.reply(message, {
        parse_mode: "HTML",
        disable_web_page_preview: true,
      });

      console.log("✅ Message Sent");

    } catch (err) {

      console.error("❌ TAG ALL ERROR");
      console.error(err);

      return ctx.reply(
        `❌ Error:\n${err.message}`
      );

    }

  });
};