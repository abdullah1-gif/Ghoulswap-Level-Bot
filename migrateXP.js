require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./models/User");
const { requiredXP } = require("./utils/levelSystem");

mongoose
    .connect(process.env.MONGO_URI)
    .then(async () => {

        console.log("✅ Connected to MongoDB");

        const users = await User.find();

        for (const user of users) {

            let totalXP = 0;

            // Add XP of completed levels
            for (let level = 1; level < user.level; level++) {
                totalXP += requiredXP(level);
            }

            // Add current XP
            totalXP += user.xp;

            user.totalXP = totalXP;

            await user.save();

            console.log(
                `✔ ${user.firstName} -> Total XP = ${totalXP}`
            );
        }

        console.log("\n🎉 Migration Completed!");

        process.exit();

    })
    .catch(console.error);