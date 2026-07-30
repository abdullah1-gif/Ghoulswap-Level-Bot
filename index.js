require("dotenv").config();

const express = require("express");
const { Telegraf } = require("telegraf");
const mongoose = require("mongoose");

const startCommand = require("./commands/start");
const profileCommand = require("./commands/profile");
const pingCommand = require("./commands/ping");
const leaderboardCommand = require("./commands/leaderboard");
const rankCommand = require("./commands/rank");
const dailyCommand = require("./commands/daily");
const missionsCommand = require("./commands/missions");
const messageXP = require("./events/messageXP");
const addXPCommand = require("./commands/addxp");
const removeXPCommand = require("./commands/removexp");
const setXPCommand = require("./commands/setxp");
const setLevelCommand = require("./commands/setlevel");
const resetXPCommand = require("./commands/resetxp");
const achievementsCommand = require("./commands/achievements");
const welcomeEvent = require("./events/welcome");
const rulesCommand = require("./commands/rules");
const warningsCommand = require("./commands/warnings");
const clearWarningsCommand = require("./commands/clearwarnings");
const muteCommand = require("./commands/mute");
const unmuteCommand = require("./commands/unmute");
const kickCommand = require("./commands/kick");
const banCommand = require("./commands/ban");
const unbanCommand = require("./commands/unban");
const warnCommand = require("./commands/warn");
const unwarnCommand = require("./commands/unwarn");
const antiSpam = require("./middlewares/antiSpam");
const antiLink = require("./middlewares/antiLink");
const antiMedia = require("./middlewares/antiMedia");
const antiForward = require("./middlewares/antiForward");
const verifyCommand = require("./commands/verify");
const verificationEvent = require("./events/verification");
const gstartCommand = require("./commands/gstart");
const giveawayEvent = require("./events/giveaway");
const giveawayEnd = require("./events/giveawayEnd");
const grerollCommand = require("./commands/greroll");
const gendCommand = require("./commands/gend");
const gdeleteCommand = require("./commands/gdelete");
const tagAll = require("./commands/tagall");

const bot = new Telegraf(process.env.BOT_TOKEN);

const app = express();

const PORT = process.env.PORT || 3000;

const startButtons = require("./events/startButtons");

bot.use(antiSpam);
bot.use(antiLink);
bot.use(antiMedia);
bot.use(antiForward);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.log("❌ MongoDB Error:", err));

// Commands
bot.start(startCommand);
bot.command("ping", pingCommand);
bot.command("profile", profileCommand);
bot.command("leaderboard", leaderboardCommand);
bot.command("rank", rankCommand);
bot.command("daily", dailyCommand);
bot.command("missions", missionsCommand);

bot.command("addxp", addXPCommand);
bot.command("removexp", removeXPCommand);
bot.command("setxp", setXPCommand);
bot.command("setlevel", setLevelCommand);
bot.command("resetxp", resetXPCommand);

bot.command("achievements", achievementsCommand);

bot.command("warnings", warningsCommand);
bot.command("clearwarnings", clearWarningsCommand);

bot.command("mute", muteCommand);
bot.command("unmute", unmuteCommand);
bot.command("kick", kickCommand);
bot.command("ban", banCommand);
bot.command("unban", unbanCommand);
bot.command("warn", warnCommand);
bot.command("unwarn", unwarnCommand);
bot.command("gstart", gstartCommand);
bot.command("greroll", grerollCommand);
bot.command("gend", gendCommand);
bot.command("rules", rulesCommand);
bot.command("gdelete", gdeleteCommand);
bot.command("verify", verifyCommand);


// Events
welcomeEvent(bot);
messageXP(bot);
verificationEvent(bot);
giveawayEvent(bot);
giveawayEnd(bot);
startButtons(bot);
tagAll(bot);

bot.command("test123", async (ctx) => {
    console.log("TEST COMMAND WORKING");
    await ctx.reply("✅ Test command works!");
});

// =========================
// Health Check
// =========================

app.get("/", (req, res) => {

    res.send("✅ Ghoulswap Bot is Running!");

});

// =========================
// Telegram Webhook
// =========================

app.use(bot.webhookCallback("/webhook"));

// =========================
// Start Server
// =========================

app.listen(PORT, async () => {

    console.log(`✅ Server Running on Port ${PORT}`);

    if (process.env.WEBHOOK_URL) {

        await bot.telegram.setWebhook(
            `${process.env.WEBHOOK_URL}/webhook`
        );

        console.log("✅ Webhook Connected");

    } else {

        console.log("❌ WEBHOOK_URL Missing");

    }

});
