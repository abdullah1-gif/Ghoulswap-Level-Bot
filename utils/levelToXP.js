const { requiredXP } = require("./levelSystem");

function levelToXP(level) {

    if (level <= 1) {
        return 0;
    }

    let totalXP = 0;

    for (let i = 1; i < level; i++) {
        totalXP += requiredXP(i);
    }

    return totalXP;
}

module.exports = levelToXP;