const { requiredXP } = require("./levelSystem");

function calculateLevel(totalXP) {

    let level = 1;
    let currentXP = totalXP;

    while (currentXP >= requiredXP(level)) {
        currentXP -= requiredXP(level);
        level++;
    }

    return {
        level,
        xp: currentXP,
    };
}

module.exports = calculateLevel;