const mongoose = require("mongoose");

const groupMemberSchema = new mongoose.Schema(
    {
        groupId: {
            type: Number,
            required: true,
        },

        telegramId: {
            type: Number,
            required: true,
        },

        username: {
            type: String,
            default: "",
        },

        firstName: {
            type: String,
            default: "",
        },

        xp: {
            type: Number,
            default: 0,
        },

        totalXP: {
            type: Number,
            default: 0,
        },

        level: {
            type: Number,
            default: 1,
        },

        messages: {
            type: Number,
            default: 0,
        },

        joinedAt: {
            type: Date,
            default: Date.now,
        },

        lastMessage: {
            type: Date,
            default: null,
        },

        lastDaily: {
            type: Date,
            default: null,
        },

        dailyMessages: {
            type: Number,
            default: 0,
        },

        dailyMissionClaimed: {
            type: Boolean,
            default: false,
        },

        achievements: {
            type: [String],
            default: [],
        },

        dailyStreak: {
            type: Number,
            default: 0,
        },

        weeklyMessages: {
            type: Number,
            default: 0,
        },

        weeklyMissionClaimed: {
            type: Boolean,
            default: false,
        },

        lastWeeklyReset: {
            type: Date,
            default: Date.now,
        },

        warnings: {
            type: Number,
            default: 0,
        },

        lastWarning: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// Same user can exist in multiple groups,
// but only once inside the same group.
groupMemberSchema.index(
    { groupId: 1, telegramId: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    "GroupMember",
    groupMemberSchema
);