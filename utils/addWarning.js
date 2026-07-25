module.exports = async (user) => {

    user.warnings += 1;
    user.lastWarning = new Date();

    await user.save();

    return user.warnings;
};