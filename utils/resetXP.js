const setXP = require("./setXP");

async function resetXP(user) {
    return await setXP(user, 0);
}

module.exports = resetXP;