const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  telegramId: {
    type: Number,
    required: true,
    unique: true,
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
groups: {
    type: [Number],
    default: [],
},
});

module.exports = mongoose.model("User", userSchema);