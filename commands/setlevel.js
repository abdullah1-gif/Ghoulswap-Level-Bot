const setXP = require("../utils/setXP");
const levelToXP = require("../utils/levelToXP");
const checkAdmin = require("../utils/isAdmin");
const findUser = require("../utils/findUser");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    try {

        // =========================
        // Admin Check
        // =========================

        const isAdmin = await checkAdmin(ctx);

        if (!isAdmin) {

            const message = await ctx.reply(
                "❌ Only group admins can use this command."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Arguments
        // =========================

        const args = ctx.message.text
            .trim()
            .split(/\s+/);

        let level;

        // =========================
        // Reply Method
        // =========================

        if (ctx.message.reply_to_message) {

            if (args.length !== 2) {

                const message = await ctx.reply(
                    `Usage:

Reply Method:
/setlevel 5

Username Method:
/setlevel @username 5`
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            level = Number(args[1]);

        }

        // =========================
        // Username Method
        // =========================

        else {

            if (args.length !== 3) {

                const message = await ctx.reply(
                    `Usage:

Reply Method:
/setlevel 5

Username Method:
/setlevel @username 5`
                );

                deleteAfter(ctx, message, 30);
                return;
            }

            level = Number(args[2]);
        }

        // =========================
        // Validate Level
        // =========================

        if (
            isNaN(level) ||
            level < 1 ||
            !Number.isInteger(level)
        ) {

            const message = await ctx.reply(
                "❌ Invalid level."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Find Group Member
        // =========================

        const user = await findUser(ctx);

        if (!user) {

            const message = await ctx.reply(
                "❌ User not found in this group."
            );

            deleteAfter(ctx, message, 30);
            return;
        }

        // =========================
        // Convert Level → XP
        // =========================

        const totalXP = levelToXP(level);

        // =========================
        // Set XP
        // =========================

        const result = await setXP(
            user,
            totalXP
        );

        // =========================
        // Success Message
        // =========================

        const message = await ctx.reply(
            `✅ Level Updated

👤 ${user.firstName}

⭐️ Level: ${result.level}

⚡ Current XP: ${result.xp}

🏆 Total XP: ${result.totalXP}`
        );

        deleteAfter(ctx, message, 30);

    } catch (err) {

        console.log(err);

        const errorMessage = await ctx.reply(
            "❌ Something went wrong."
        );

        deleteAfter(
            ctx,
            errorMessage,
            30
        );
    }

};