const community = require("../config/community");

module.exports = async (ctx) => {

    let rulesText = "";

    community.rules.forEach((rule, index) => {
        rulesText += `${index + 1}. ${rule}\n`;
    });

    return ctx.reply(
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

};