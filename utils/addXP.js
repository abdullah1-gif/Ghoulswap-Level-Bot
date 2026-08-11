const calculateLevel = require("./xpEngine");

async function addXP(user, amount) {

    const oldLevel = user.level;

    // Add XP to total XP
    user.totalXP += amount;

    // Prevent negative XP
    if (user.totalXP < 0) {
        user.totalXP = 0;
    }

    // Calculate level and current XP
    const result = calculateLevel(user.totalXP);

    user.level = result.level;
    user.xp = result.xp;

    await user.save();

    return {
        leveledUp: result.level > oldLevel,
        leveledDown: result.level < oldLevel,
        level: user.level,
        xp: user.xp,
        totalXP: user.totalXP,
    };
}

module.exports = addXP;