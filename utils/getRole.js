const roles = require("../data/roles");

function getRole(level) {

    let currentRole = roles[0].role;

    for (const item of roles) {

        if (level >= item.minLevel) {
            currentRole = item.role;
        }

    }

    return currentRole;
}

module.exports = getRole;