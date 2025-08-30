const mineflayer = require('mineflayer')

// ====== CHANGE THESE TWO ONLY ======
const bot = mineflayer.createBot({
  host: "PanjabSMP0023.aternos.me",   // <-- yahan apne server ka IP ya domain daalo
  port: 54631,              // agar server port alag hai to change karo
  username: "AFK_Bot",      // <-- bot ka username
  version: false            // auto-detect version
})
// ==================================

// Chat log terminal me show karne ke liye
bot.on("chat", (username, message) => {
  if (username === bot.username) return
  console.log(`<${username}> ${message}`)
})

bot.once("spawn", () => {
  console.log("✅ Bot server me join ho gaya aur AFK mode me hai.")

  // Jump every 1 min (AFK kick avoid)
  setInterval(() => {
    bot.setControlState('jump', true)
    setTimeout(() => bot.setControlState('jump', false), 500)
  }, 60000)

  // Rotate slowly
  setInterval(() => {
    bot.look(bot.entity.yaw + 1, bot.entity.pitch, true)
  }, 1000)

  // Custom message every 5 minutes
  setInterval(() => {
    bot.chat("Subscribe to Ishmeet Playz 😎")
  }, 300000) // 5 minutes
})

// Auto-reconnect if disconnected
bot.on("end", () => {
  console.log("❌ Bot disconnect ho gaya, 5 sec baad reconnect kar raha hai...")
  setTimeout(() => {
    mineflayer.createBot(bot.options)
  }, 5000)
})
