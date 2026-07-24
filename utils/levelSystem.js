function requiredXP(level) {
    return 100 + (level - 1) * 150;
}

module.exports = {
    requiredXP,
};