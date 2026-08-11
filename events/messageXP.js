const User = require("../models/User");
const GroupMember = require("../models/GroupMember");

const addXP = require("../utils/addXP");
const checkAchievements = require("../utils/checkAchievements");
const checkWeeklyMission = require("../utils/checkWeeklyMission");
const deleteAfter = require("../utils/deleteAfter");

module.exports = (bot) => {

    bot.on("text", async (ctx) => {

        try {

            // =========================
            // Ignore Commands
            // =========================

            if (ctx.message.text.startsWith("/")) {
                return;
            }

            // =========================
            // Only Groups
            // =========================

            if (
                ctx.chat.type !== "group" &&
                ctx.chat.type !== "supergroup"
            ) {
                return;
            }

            const groupId = ctx.chat.id;
            const telegramId = ctx.from.id;

            // =========================
            // Find Group Member
            // =========================

            let user = await GroupMember.findOne({
                groupId: groupId,
                telegramId: telegramId,
            });

            // =========================
            // Create Group Member
            // =========================

            if (!user) {

                user = await GroupMember.create({

                    groupId: groupId,

                    telegramId: telegramId,

                    username:
                        ctx.from.username || "",

                    firstName:
                        ctx.from.first_name || "",

                });

            } else {

                // Update basic information

                user.username =
                    ctx.from.username || "";

                user.firstName =
                    ctx.from.first_name || "";

            }

            // =========================
            // XP Cooldown
            // =========================

            const now = new Date();

            if (
                user.lastMessage &&
                now - user.lastMessage < 30000
            ) {

                await user.save();

                return;
            }

            user.lastMessage = now;

            // =========================
            // Message Counters
            // =========================

            user.dailyMessages++;
            user.messages++;
            user.weeklyMessages++;

            // =========================
            // Add XP
            // =========================

            const result = await addXP(
                user,
                10
            );

            // =========================
            // Achievements
            // =========================

            await checkAchievements(
                ctx,
                user
            );

            // =========================
            // Weekly Mission
            // =========================

            await checkWeeklyMission(
                ctx,
                user
            );

            // =========================
            // Daily Mission
            // =========================

            if (
                user.dailyMessages >= 20 &&
                !user.dailyMissionClaimed
            ) {

                user.dailyMissionClaimed = true;

                const missionReward = await addXP(
                    user,
                    100
                );

                const message = await ctx.reply(
                    `🎉 Daily Mission Completed!

🏆 Reward: +100 XP`
                );

                deleteAfter(
                    ctx,
                    message,
                    30
                );

                if (missionReward.leveledUp) {

                    const levelMessage =
                        await ctx.reply(
                            `🎊 Congratulations!

You reached Level ${missionReward.level}!`
                        );

                    deleteAfter(
                        ctx,
                        levelMessage,
                        30
                    );
                }
            }

            // =========================
            // Level Up
            // =========================

            if (result.leveledUp) {

                const message = await ctx.reply(
                    `🎉 Congratulations ${ctx.from.first_name}!

You reached Level ${result.level}!`
                );

                deleteAfter(
                    ctx,
                    message,
                    30
                );
            }

            // =========================
            // Save Group Member
            // =========================

            await user.save();

        } catch (err) {

            console.log(
                "MessageXP Error:",
                err
            );

        }

    });

};