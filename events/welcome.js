module.exports = (bot) => {

    bot.on("new_chat_members", async (ctx) => {

        for (const member of ctx.message.new_chat_members) {

            await ctx.reply(
`👋 Welcome to Ghoulswap!

Hello ${member.first_name} 🚀

We're excited to have you join our community.

📌 Start here:
/start

🎯 Earn XP by chatting.
🏆 Complete missions.
🔥 Build your streak.
👻 Unlock achievements.

Enjoy your stay! 💙`
            );

        }

    });

};