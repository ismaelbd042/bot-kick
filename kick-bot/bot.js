
// ===== CONFIG =====
const CHANNEL_ID = 1935204; // tu chatroom id
const TOKEN = "347599977|SNNVXWMXSeqqQDik3OQhfrkBSKby5jsbPK8dOYQi"; // 👈 importante

const messages = [
  "calvo reputo",
  "[emote:37226:KEKW]",
  "[emote:4148085:SUSSY]",
  "vaya tela pelao",
  "!points",
  "[emote:4147884:vibePls]"
];

// estado del bot
let active = false;

// mensaje aleatorio
function randomMessage() {
  return messages[Math.floor(Math.random() * messages.length)];
}

// intervalo 4–6 min
function randomDelay() {
  return (10 + Math.random() * 2) * 60 * 1000;
}

// enviar mensaje
async function sendMessage() {
  if (!active) return;

  const msg = randomMessage();

  try {
    const res = await fetch(`https://kick.com/api/v2/messages/send/${CHANNEL_ID}`, {
      method: "POST",
      headers: {
        "authorization": `Bearer ${TOKEN}`,
        "content-type": "application/json",
        "x-app-platform": "web"
      },
      body: JSON.stringify({
        content: msg,
        type: "message"
      })
    });

    const data = await res.json();

    if (res.ok) {
      console.log("✅ enviado:", msg);
    } else {
      console.log("❌ error en respuesta");
    }
  } catch (err) {
    console.log("❌ error:", err.message);
  }

  if (active) {
    const delay = randomDelay();
    scheduleNextMessage(delay);
  }
}

// programar próximo mensaje con cuenta regresiva
function scheduleNextMessage(delay) {
  const startTime = Date.now();
  const endTime = startTime + delay;
  
  // Mostrar el delay inicial
  const minutes = Math.floor(delay / 60000);
  const seconds = Math.floor((delay % 60000) / 1000);
  console.log(`⏱️  próximo mensaje en ${minutes}m ${seconds}s`);
  console.log("--------------------------------------");

  // Mostrar cada minuto el tiempo restante
  const minuteInterval = setInterval(() => {
    if (!active) {
      clearInterval(minuteInterval);
      return;
    }
    const remaining = endTime - Date.now();
    if (remaining > 30000) {
      const mins = Math.floor(remaining / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      console.log(`⏱️  faltan ${mins}m ${secs}s`);
    }
  }, 60000);

  // Números para la cuenta atrás final
  const countdown = [30, 10, 5, 3, 2, 1];
  
  countdown.forEach(seconds => {
    const timeUntilAlert = delay - (seconds * 1000);
    
    setTimeout(() => {
      if (active) {
        console.log(`⏰ ${seconds}s para el próximo mensaje`);
      }
    }, timeUntilAlert);
  });

  // Enviar siguiente mensaje
  setTimeout(() => {
    clearInterval(minuteInterval);
    if (active) {
      sendMessage();
    }
  }, delay);
}

// control manual
process.stdin.on("data", (data) => {
  const cmd = data.toString().trim();

  if (cmd === "start") {
    if (!active) {
      active = true;
      console.log("🟢 BOT ACTIVADO");
      sendMessage();
    }
  }

  if (cmd === "stop") {
    active = false;
    console.log("🔴 BOT PARADO");
  }
});

console.log("Escribe: start o stop");