const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// MADU WP BOT Client එක ආරම්භ කිරීම
const client = new Client({
    authStrategy: new LocalAuth()
});

// QR Code එක Terminal එකේ පෙන්වීම සඳහා
client.on('qr', (qr) => {
    console.log('--- MADU WP BOT ---');
    console.log('කරුණාකර පහත QR කේතය ඔබේ WhatsApp එකෙන් Scan කරන්න:');
    qrcode.generate(qr, { small: true });
});

// Bot එක සාර්ථකව Connect වූ පසු ලැබෙන Message එක
client.on('ready', () => {
    console.log('MADU WP BOT එක සාර්ථකව වැඩ ආරම්භ කලා සර්! 🚀');
});

// මැසේජ් ලැබෙන විට ක්‍රියාත්මක වන කොටස (Automation)
client.on('message', async (msg) => {
    const messageBody = msg.body.toLowerCase();

    // 1. "hi" හෝ "hello" කියූ විට ලැබෙන පිළිතුර
    if (messageBody === 'hi' || messageBody === 'hello') {
        msg.reply('හෙලෝ! මම MADU WP BOT. ඔබට මගෙන් ලැබිය යුතු සේවාව කුමක්ද? 😊');
    }

    // 2. "bot" කියා එවූ විට ලැබෙන පිළිතුර
    else if (messageBody === 'bot') {
        msg.reply('ඔව් සර්, මම ක්‍රියාකාරීව ඉන්නේ! 🤖✨');
    }
    
    // ඔබට අවශ්‍ය නම් තවත් commands මෙතනට එකතු කරන්න පුළුවන්
});

client.initialize();
