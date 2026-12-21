const { cmd } = require('../command');
const { sticker } = require('../lib/sticker');

// 1. MENU - ساری کمانڈز کی لسٹ
cmd({ pattern: "menu", desc: "All Commands", category: "main", filename: __filename }, async (conn, mek, m, { reply }) => {
  let txt = `*JAWAD-MD ALL COMMANDS*\n\n*MAIN:*\n.menu, .ping, .alive, .owner\n\n*GROUP:*\n.tagall, .hidetag, .kick, .add, .promote, .demote, .mute, .unmute, .welcome, .goodbye, .antilink\n\n*DOWNLOAD:*\n.song, .video, .ytmp3, .play, .tiktok, .fb, .insta\n\n*STICKER:*\n.sticker, .take\n\n*AI:*\n.ai, .gpt\n\n*FUN:*\n.joke, .quote, .truth, .dare\n\n*OWNER:*\n.restart, .block, .unblock`;
  return reply(txt);
});

// 2. PING
cmd({ pattern: "ping", desc: "Ping", category: "main", filename: __filename }, async (conn, mek, m, { reply }) => {
  let start = Date.now();
  await reply("Pong... 🏓");
  return reply(`Speed: ${Date.now() - start}ms`);
});

// 3. ALIVE
cmd({ pattern: "alive", desc: "Bot Alive", category: "main", filename: __filename }, async (conn, mek, m, { reply }) => {
  return reply("Bot Active Hai ✅\nJAWAD-MD Running...");
});

// 4. STICKER
cmd({ pattern: "sticker", desc: "Make Sticker", category: "sticker", filename: __filename }, async (conn, mek, m, { quoted, reply }) => {
  try {
    let media = quoted ? quoted : m;
    let buffer = await conn.downloadMediaMessage(media);
    let st = await sticker(buffer, { packname: "JAWAD-MD", author: "JawadTechX" });
    return conn.sendMessage(m.chat, { sticker: st }, { quoted: mek });
  } catch { return reply("کوئی تصویر / ویڈیو بھیجو اور .sticker لکھو"); }
});

// 5. TAGALL
cmd({ pattern: "tagall", desc: "Tag All", category: "group", filename: __filename }, async (conn, mek, m, { participants, reply, args }) => {
  let text = args.join(" ") || "Attention Everyone 📢";
  let users = participants.map(p => p.id);
  return conn.sendMessage(m.chat, { text: text, mentions: users }, { quoted: mek });
});

// 6. HIDETAG
cmd({ pattern: "hidetag", desc: "Hide Tag", category: "group", filename: __filename }, async (conn, mek, m, { participants, args }) => {
  let text = args.join(" ") || "Hi 👋";
  let users = participants.map(p => p.id);
  return conn.sendMessage(m.chat, { text: text, mentions: users }, { quoted: mek });
});

// 7. KICK
cmd({ pattern: "kick", desc: "Kick Member", category: "group", filename: __filename }, async (conn, mek, m, { quoted, reply }) => {
  if (!quoted) return reply("جس کو نکالنا ہے اس کے میسج پر ریپلائی کر کے .kick لکھو");
  await conn.groupParticipantsUpdate(m.chat, [quoted.sender], "remove");
  return reply("نکال دیا گیا ✅");
});

// 8. PROMOTE / DEMOTE
cmd({ pattern: "promote", desc: "Make Admin", category: "group", filename: __filename }, async (conn, mek, m, { quoted, reply }) => {
  if (!quoted) return reply("ریپلائی کر کے .promote لکھو");
  await conn.groupParticipantsUpdate(m.chat, [quoted.sender], "promote");
  return reply("ایڈمن بنا دیا ✅");
});

cmd({ pattern: "demote", desc: "Remove Admin", category: "group", filename: __filename }, async (conn, mek, m, { quoted, reply }) => {
  if (!quoted) return reply("ریپلائی کر کے .demote لکھو");
  await conn.groupParticipantsUpdate(m.chat, [quoted.sender], "demote");
  return reply("ایڈمن سے ہٹا دیا ✅");
});

// 9. MUTE / UNMUTE
cmd({ pattern: "mute", desc: "Mute Group", category: "group", filename: __filename }, async (conn, mek, m, { reply }) => {
  await conn.groupSettingUpdate(m.chat, "announcement");
  return reply("گروپ Mute ہو گیا 🔇");
});

cmd({ pattern: "unmute", desc: "Unmute Group", category: "group", filename: __filename }, async (conn, mek, m, { reply }) => {
  await conn.groupSettingUpdate(m.chat, "not_announcement");
  return reply("گروپ Unmute ہو گیا 🔊");
});

// 10. JOKE
cmd({ pattern: "joke", desc: "Joke", category: "fun", filename: __filename }, async (conn, mek, m, { reply }) => {
  let jokes = ["استاد: بیٹا تم بڑے ہو کر کیا بنو گے؟\nبچہ: یوٹیوبر، پڑھائی سے تو کچھ نہیں ہوتا 😂", "واٹس ایپ بوٹ بھی تھک جاتا ہے، بس تم نہیں تھکتے 😅", "پاکستانی وائی فائی اور قسمت، دونوں کا کوئی بھروسہ نہیں 😂"];
  return reply(jokes[Math.floor(Math.random() * jokes.length)]);
});

// 11. OWNER
cmd({ pattern: "owner", desc: "Owner Info", category: "main", filename: __filename }, async (conn, mek, m, { reply }) => {
  return reply("Bot Owner: JawadTechX\nBot: JAWAD-MD");
});
