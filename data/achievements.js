module.exports = [
    {
        id: "first_message",
        name: "📝 First Message",
        check: (user) => user.messages >= 1,
        reward: 20,
    },
    {
        id: "chatter_50",
        name: "💬 50 Messages",
        check: (user) => user.messages >= 50,
        reward: 50,
    },
    {
        id: "chatter_100",
        name: "💬 100 Messages",
        check: (user) => user.messages >= 100,
        reward: 100,
    },
    {
        id: "level_5",
        name: "⭐ Reach Level 5",
        check: (user) => user.level >= 5,
        reward: 100,
    },
    {
        id: "level_10",
        name: "🌟 Reach Level 10",
        check: (user) => user.level >= 10,
        reward: 250,
    },
{
    id: "streak_7",
    name: "🔥 7-Day Streak",
    check: (user) => user.dailyStreak >= 7,
    reward: 150,
},
{
    id: "streak_30",
    name: "🔥 30-Day Streak",
    check: (user) => user.dailyStreak >= 30,
    reward: 500,
},
];