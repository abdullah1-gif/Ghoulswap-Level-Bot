const community = require("../config/community");
const deleteAfter = require("../utils/deleteAfter");

module.exports = async (ctx) => {

    let rulesText = "";

    community.rules.forEach((rule, index) => {
        rulesText += `${index + 1}. ${rule}\n`;
    });

    const message = await ctx.reply(
`📜 ${community.name} Community Rules

━━━━━━━━━━━━━━

${rulesText}

━━━━━━━━━━━━━━

🌐 Website
${community.website}

📖 Docs
${community.docs}

❌ Breaking the rules may result in warnings or removal.`
    );

    deleteAfter(ctx, message, 30);

};