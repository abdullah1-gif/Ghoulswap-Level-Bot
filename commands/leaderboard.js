const User = require("../models/User");

module.exports = async (ctx) => {
  try {
    const users = await User.find()
      .sort({ level: -1, xp: -1 })
      .limit(10);

    if (users.length === 0) {
      return ctx.reply("📭 No users found.");
    }

    let message = "🏆 *Ghoulswap Leaderboard*\n\n";

    users.forEach((user, index) => {
      let medal = "";

      if (index === 0) medal = "🥇";
      else if (index === 1) medal = "🥈";
      else if (index === 2) medal = "🥉";
      else medal = `${index + 1}.`;

      message += `${medal} ${
        user.firstName || "Unknown"
      }\n`;
      message += `⭐ Level: ${user.level}\n`;
      message += `⚡ XP: ${user.xp}\n\n`;
    });

    ctx.reply(message, {
      parse_mode: "Markdown",
    });

  } catch (err) {
    console.log(err);
    ctx.reply("❌ Failed to load leaderboard.");
  }
};