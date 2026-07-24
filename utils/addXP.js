const { requiredXP } = require("./levelSystem");

async function addXP(user, amount) {
    user.xp += amount;

    let leveledUp = false;

    while (user.xp >= requiredXP(user.level)) {
        user.xp -= requiredXP(user.level);
        user.level++;
        leveledUp = true;
    }

    await user.save();


    return {
        leveledUp,
        level: user.level,
    };
}

module.exports = addXP;