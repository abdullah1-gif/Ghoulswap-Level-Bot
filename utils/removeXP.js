const calculateLevel = require("./xpEngine");

async function removeXP(user, amount) {

    const oldLevel = user.level;

    user.totalXP -= amount;

    if (user.totalXP < 0) {
        user.totalXP = 0;
    }

    const result = calculateLevel(user.totalXP);

    user.level = result.level;
    user.xp = result.xp;

    await user.save();

    return {
        leveledDown: result.level < oldLevel,
        level: user.level,
        xp: user.xp,
        totalXP: user.totalXP,
    };
}

module.exports = removeXP;