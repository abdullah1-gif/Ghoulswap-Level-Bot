const User = require("../models/User");
const GroupMember = require("../models/GroupMember");
const mainMenu = require("../keyboards/mainMenu");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        const telegramId = ctx.from.id;

        const isGroup =
            ctx.chat.type === "group" ||
            ctx.chat.type === "supergroup";

        // =========================
        // Find / Create Global User
        // =========================

        let user = await User.findOne({
            telegramId: telegramId,
        });

        if (!user) {

            user = await User.create({

                telegramId: telegramId,

                username: ctx.from.username || "",

                firstName: ctx.from.first_name || "",

                lastName: ctx.from.last_name || "",

                groups: isGroup
                    ? [ctx.chat.id]
                    : [],

            });

        } else {

            // Update user information

            user.username =
                ctx.from.username || "";

            user.firstName =
                ctx.from.first_name || "";

            user.lastName =
                ctx.from.last_name || "";

            // =========================
            // Save Group Membership
            // =========================

            if (
                isGroup &&
                !user.groups.includes(ctx.chat.id)
            ) {

                user.groups.push(ctx.chat.id);

            }

            await user.save();

        }

        // =========================
        // Create / Update Group Member
        // =========================

        if (isGroup) {

            let groupMember =
                await GroupMember.findOne({
                    groupId: ctx.chat.id,
                    telegramId: telegramId,
                });

            if (!groupMember) {

                groupMember =
                    await GroupMember.create({

                        groupId: ctx.chat.id,

                        telegramId: telegramId,

                        username:
                            ctx.from.username || "",

                        firstName:
                            ctx.from.first_name || "",

                    });

                console.log(
                    `✅ GroupMember Created: ${telegramId} -> ${ctx.chat.id}`
                );

            } else {

                groupMember.username =
                    ctx.from.username || "";

                groupMember.firstName =
                    ctx.from.first_name || "";

                await groupMember.save();

            }

        }

        // =========================
        // Welcome Message
        // =========================

        const message = await ctx.reply(
`👻 Welcome to Ghoulswap Level Bot!

Level up by chatting in the community, earn XP, climb the leaderboard, and unlock rewards.

Choose an option below 👇`,
            mainMenu
        );

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.error(
            "Start Command Error:",
            err
        );

        const message = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(
            ctx,
            message,
            30
        );
    }

};