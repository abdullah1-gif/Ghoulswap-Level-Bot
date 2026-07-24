const calculateLevel = require("./xpEngine");

async function setXP(user, amount) {

    if (amount < 0) {
        amount = 0;
    }

    user.totalXP = amount;

    const result = calculateLevel(user.totalXP);

    user.level = result.level;
    user.xp = result.xp;

    await user.save();

    return {
        level: user.level,
        xp: user.xp,
        totalXP: user.totalXP,
    };
}

module.exports = setXP;