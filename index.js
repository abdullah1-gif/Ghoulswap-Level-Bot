require("dotenv").config();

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

const bot = new Telegraf(process.env.BOT_TOKEN);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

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

bot.command("rules", rulesCommand);

messageXP(bot);
welcomeEvent(bot);


bot.launch();

console.log("✅ Bot is Running...");

