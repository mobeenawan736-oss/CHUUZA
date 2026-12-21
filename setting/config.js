// CHUUZA MD — setting/config.js
// Ye file tumhari apni hai — naam, number, channel yahan se badlo.
// Database band hai: bot local files se chalta hai, koi MongoDB nahi chahiye.
const fs = require('fs')

global.owner = "923358102352" // owner ka number, country code ke saath
global.OWNER_NAME = "MOBI ⁴⁶"
global.BOT_NAME = "CHUUZA MD"
global.botName = "CHUUZA MD"
global.botname = "CHUUZA MD"
global.creatorName = "CHUUZA MD"
global.author = "CHUUZA MD"
global.footer = "CHUUZA MD"
global.version = "V1"
global.location = "AZAD KASHMIR 💀🚩"

global.logo = "https://i.ibb.co/BHNCC3vt/ERFAN-MD.jpg"
global.banner = "https://i.ibb.co/ZpW7nppf/ERFAN-MD.jpg"
global.menuImages = ["https://i.ibb.co/ZpW7nppf/ERFAN-MD.jpg"]
global.channelJid = "120363425105408494@newsletter"
global.channelName = "CHUUZA MD"

// Database OFF — bina database ke chalega, sessions/settings local disk par.
global.database = false
global.mongoUri = ""

global.prefix = ['.', '!', '#', '/', '@']
global.xprefix = '.'
global.status = false // false = self mode, true = public mode

global.link = "https://whatsapp.com/channel/0029VbD4MW30rGiHwJgEjK2w"
global.wagc = "https://whatsapp.com/channel/0029VbD4MW30rGiHwJgEjK2w"
global.thumbnail = "https://i.ibb.co/BHNCC3vt/ERFAN-MD.jpg"
global.packname = "CHUUZA MD 💀"
global.themeemoji = "🐣"

global.autoRecording = false
global.autoTyping = false
global.autorecordtype = false
global.autoread = false
global.autobio = true
global.autoswview = false

global.mess = {
  wait: "⏳ CHUUZA MD soch raha hai...",
  success: "✔️ Done — CHUUZA MD",
  on: "✔️ CHUUZA MD ACTIVE",
  off: "❌ OFF",
  query: { text: "Text kahan hai?", link: "Link kahan hai?" },
  error: { fitur: "Sorry, is feature me error aaya. Dobara try karo ya owner se rabta karo." },
  only: {
    group: "Sorry, ye feature sirf group me chalti hai.",
    private: "Sorry, ye feature sirf private chat me chalti hai.",
    owner: "Aap owner nahi hain, is liye ye command use nahi kar sakte. Ye command sirf CHUUZA MD ke owner ke liye hai.",
    premium: "👑 Ye premium command hai — premium lene ke liye owner se rabta karein.",
    admin: "Sorry, ye feature sirf group admins ke liye hai.",
    badmin: "Pehle bot ko group admin banao.",
  }
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
