const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    console.log('--- MADU WP BOT ---');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('MADU WP BOT සාර්ථකව සක්‍රීයයි! 🚀');
});

// Bot ක්‍රියාකාරීත්වය
client.on('message', async (msg) => {
    const messageBody = msg.body.trim().toLowerCase();
    const chat = await msg.getChat();

    // 1. ප්‍රධාන මෙනුව (Main Menu)
    if (messageBody === '.menu' || messageBody === '.help') {
        let menuText = `🤖 *MADU WP BOT MAIN MENU* 🤖\n\n`;
        menuText += `අණදීම් ක්‍රියාත්මක කිරීමට අදාළ අකුර/වචනය Type කරන්න:\n\n`;
        menuText += `📌 *.info* - බොට් පිළිබඳ විස්තර\n`;
        menuText += `📌 *.owner* - අයිතිකරුගේ විස්තර\n`;
        menuText += `📌 *.ping* - බොට්ගේ වේගය පරීක්ෂා කිරීමට\n\n`;
        menuText += `© 2026 MADU BOT Inc.`;
        
        await client.sendMessage(msg.from, menuText);
    }

    // 2. Ping Command
    else if (messageBody === '.ping') {
        const start = Date.now();
        const response = await msg.reply('Pong! 🏓');
        const end = Date.now();
        await response.edit(`⚡ *Madu Bot Speed:* ${end - start}ms`);
    }

    // 3. Owner Info
    else if (messageBody === '.owner') {
        msg.reply('👨‍💻 *MADU WP BOT Owner:* Madu\n📞 *Contact:* +94750328620');
    }

    // 4. Group එකකදී ක්‍රියාත්මක වන විධානයක් (උදාහරණයක්)
    else if (messageBody === '.kick' && chat.isGroup) {
        // මෙතනදී Bot එක Group Admin කෙනෙක්ද සහ එවපු කෙනා Admin ද කියා පරික්ෂා කර බලා ක්‍රියාත්මක කල හැක
        msg.reply('🚫 මෙම විධානය ක්‍රියාත්මක කිරීමට Admin බලතල අවශ්‍යයි.');
    }
});

client.initialize();
