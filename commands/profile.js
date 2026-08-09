const User = require("../models/User");

const { requiredXP } = require("../utils/levelSystem");
const getRole = require("../utils/getRole");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {
  try {
    const user = await User.findOne({
      telegramId: ctx.from.id,
    });
const role = getRole(user.level);
    if (!user) {
      return ctx.reply("❌ Use /start first.");
    }

const neededXP = requiredXP(user.level);

// Percentage ko 0 se 100 ke beech rakho
const percent = Math.min(
    Math.floor((user.xp / neededXP) * 100),
    100
);

// Filled blocks ko bhi 0 se 10 ke beech rakho
const filled = Math.min(
    Math.floor(percent / 10),
    10
);

const progress =
    "█".repeat(filled) +
    "░".repeat(10 - filled);

    const message = await ctx.reply(
`👤 Ghoulswap Profile

━━━━━━━━━━━━━━

👤 ${user.firstName}

👑 Role: ${role}

⭐ Level: ${user.level}
⚡ XP: ${user.xp}/${requiredXP(user.level)}

📊 ${progress} ${percent}%

🔥 Daily Streak: ${user.dailyStreak} Day(s)

📅 Joined:
${user.joinedAt.toDateString()}`
    );

    deleteAfter(ctx, message, 30);

  } catch (err) {
    console.log(err);
  }
};