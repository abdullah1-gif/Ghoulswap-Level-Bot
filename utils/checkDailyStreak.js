function checkDailyStreak(user) {

    const now = new Date();

    // =========================
    // First Claim
    // =========================

    if (!user.lastDaily) {

        user.dailyStreak = 1;
        user.lastDaily = now;

        return;
    }

    const last = new Date(user.lastDaily);

    // Remove time part
    const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    const previous = new Date(
        last.getFullYear(),
        last.getMonth(),
        last.getDate()
    );

    const diffDays = Math.floor(
        (today - previous) /
        (1000 * 60 * 60 * 24)
    );

    // =========================
    // Already Claimed Today
    // =========================

    if (diffDays === 0) {
        return;
    }

    // =========================
    // Consecutive Day
    // =========================

    if (diffDays === 1) {

        user.dailyStreak++;

    } else {

        // Missed one or more days
        user.dailyStreak = 1;
    }

    user.lastDaily = now;
}

module.exports = checkDailyStreak;