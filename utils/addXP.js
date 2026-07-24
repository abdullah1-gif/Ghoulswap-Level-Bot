const { requiredXP } = require("./levelSystem");

async function addXP(user, amount) {
    user.xp += amount;

    console.log("XP Before Save:", user.xp);

    let leveledUp = false;

    while (user.xp >= requiredXP(user.level)) {
        user.xp -= requiredXP(user.level);
        user.level++;
        leveledUp = true;
    }

    await user.save();

    console.log("XP Saved:", user.xp);

    return {
        leveledUp,
        level: user.level,
    };
}

module.exports = addXP;