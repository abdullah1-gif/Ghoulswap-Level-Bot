const User = require("../models/User");

module.exports = async (ctx) => {

    const user = await User.findOne({
        telegramId: ctx.from.id
    });

    if (!user) {
        return ctx.reply("❌ Use /start first.");
    }

    const target = 20;

    const progress = Math.min(user.dailyMessages, target);

    const status =
        progress >= target
            ? "✅ Completed"
            : "❌ In Progress";

    ctx.reply(

`🎯 Daily Mission

💬 Send 20 Messages

📈 Progress: ${progress}/${target}

🎁 Reward:
+100 XP

${status}`

    );

};