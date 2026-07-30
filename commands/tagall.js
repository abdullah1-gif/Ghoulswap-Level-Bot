const User = require("../models/User");
const isAdmin = require("../utils/isAdmin");

module.exports = async (ctx) => {
  try {
    if (ctx.chat.type === "private") {
      return ctx.reply("❌ Ye command sirf groups me use ho sakti hai.");
    }

    const admin = await isAdmin(ctx);

    if (!admin) {
      return ctx.reply("❌ Sirf admins ye command use kar sakte hain.");
    }

    const groupId = ctx.chat.id;

    const text = ctx.message.text.split(" ").slice(1).join(" ");

    const users = await User.find({
      groups: groupId,
    });

    if (!users.length) {
      return ctx.reply("❌ Is group me koi user nahi mila.");
    }

    let message = "";

    if (text) {
      message += `📢 ${text}\n\n`;
    }

    for (const user of users) {
      if (user.username) {
        message += `@${user.username} `;
      } else {
        message += `<a href="tg://user?id=${user.telegramId}">${user.firstName}</a> `;
      }

      if (message.length > 3500) {
        await ctx.reply(message, {
          parse_mode: "HTML",
          disable_web_page_preview: true,
        });

        message = "";
      }
    }

    if (message.length) {
      await ctx.reply(message, {
        parse_mode: "HTML",
        disable_web_page_preview: true,
      });
    }

  } catch (err) {
    console.error(err);
    ctx.reply("❌ Tag All Error.");
  }
};