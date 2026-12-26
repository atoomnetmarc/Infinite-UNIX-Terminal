/**
 * TRON/Matrix UNIX Terminal Animation
 *
 * Phases:
 * 1. Flynn commands with specific outputs
 * 2. TRON-themed UNIX commands with outputs, in a fixed order
 * 3. Matrix quotes
 * 4. Reboot countdown, then restart
 *
 * Debug mode: Press Spacebar to toggle fast-forward typing
 */

const terminal = document.getElementById("terminal");

/* =========================
   Command Data Definitions
   ========================= */

// Flynn's script: ordered commands with their outputs
const flynnScript = [
  { command: "whoami", output: ["flynn"] },
  {
    command: "uname -a",
    output: [
      "SolarOS 4.0.1 Generic_50203-02 sun4m i386 Unknown.Unknown",
    ],
  },
  { command: "login -n root", output: ["Password:", "Login incorrect"] },
  { command: "login incorrect", output: [] },
  { command: "login: backdoor", output: ["No home directory specified in password file!", "Logging in with home=/"] },
  {
    command: "bin/history",
    output: [
      "488  cd /opt/LLL/controller/laser/",
      "489  vi LLLSDLaserControl.c",
      "490  make",
      "491  make install",
      "492  ./sanity_check",
      "493  ./configure -o test.cfg",
      "494  vi test.cfg",
      "495  vi last_will_and_testament.txt",
      "496  cat /proc/meminfo",
      "497  ps -a -x -u",
      "498  kill -9 2207",
      "499  kill 2208",
    ],
  },
];

// Flynn commands array (ordered)
const flynnCommands = flynnScript.map((e) => e.command);

// Flynn outputs map
const flynnOutputs = {};
flynnScript.forEach((e) => {
  flynnOutputs[e.command] = e.output;
});

/* Flynn's fantasy UNIX commands inspired by TRON (circa 1980) */
const fantasyFlynnCommands = [
  {
    command: "df -h",
    output: [
      "Filesystem      Size  Used Avail Use% Mounted on",
      "/dev/root        20M   12M    8M  60% /",
      "tmpfs             1M     0     1M   0% /tmp",
    ],
  },
  {
    command: "uptime",
    output: [
      "14:00:00 up 3 days,  4:12,  2 users,  load average: 0.05, 0.03, 0.01",
    ],
  },
  {
    command: "tail -n5 /var/log/messages",
    output: [
      "Apr 4 14:00 MCP: Sector scan complete.",
      "Apr 4 14:01 flynn: Access granted.",
      "Apr 4 14:02 dumont: User login detected.",
      "Apr 4 14:03 MCP: Monitoring active.",
      "Apr 4 14:04 system: Backup finished.",
    ],
  },
  {
    command: "cat /proc/cpuinfo",
    output: [
      "Processor   : MCP Virtual CPU",
      "BogoMIPS    : 100.00",
      "Features    : digitization encryption",
      "CPU implementer : 0x4d4350",
      "CPU architecture: 1",
    ],
  },
  {
    command: "who",
    output: ["flynn tty1 Apr 4 14:00", "dumont tty2 Apr 4 13:50"],
  },
  {
    command: "ps",
    output: [
      "  PID TTY       TIME CMD",
      "   01 tty1   00:00:01 sh",
      "   42 tty1   00:00:03 mcp",
      "   77 tty2   00:00:02 dumont",
    ],
  },
  {
    command: "cat /usr/mcp/config",
    output: ["access_level=master", "user=flynn", "status=active"],
  },
  {
    command: "login",
    output: ["login: flynn", "Password: ********", "Welcome, flynn."],
  },
  {
    command: "logout",
    output: ["Connection closed."],
  },
  {
    command: "chmod 700 /usr/mcp",
    output: [],
  },
  {
    command: "kill 42",
    output: [],
  },
  {
    command: "mail flynn",
    output: ["No mail."],
  },
  {
    command: "write dumont",
    output: ["write: dumont is not logged in"],
  },
  {
    command: "wall",
    output: ["Broadcast message from root (tty1) at 14:01..."],
  },
  {
    command: "ls /usr/mcp",
    output: ["config  core  sectors  users"],
  },
  {
    command: "ed /usr/mcp/config",
    output: ["Entering editor...", "3 lines read"],
  },
  {
    command: "date",
    output: ["Sat Apr 4 14:00:00 1981"],
  },
  {
    command: "whoami",
    output: ["flynn"],
  },
  {
    command: "pwd",
    output: ["/home/flynn"],
  },
  {
    command: "echo MCP active",
    output: ["MCP active"],
  },
  {
    command: "ls /usr/sectors",
    output: ["sector0  sector1  sector2  sector3"],
  },
  {
    command: "cat /usr/sectors/sector1",
    output: ["DATA BLOCK 1", "ENCRYPTED", "AUTHORIZED: flynn"],
  },
  {
    command: "kill 77",
    output: [],
  },
  {
    command: "exit",
    output: ["logout"],
  },
];

// UNIX phase commands array (ordered)
const randomCommands = fantasyFlynnCommands.map((e) => e.command);

// UNIX phase outputs map
const randomOutputs = {};
fantasyFlynnCommands.forEach((e) => {
  randomOutputs[e.command] = e.output;
});

/* =========================
   Animation State Variables
   ========================= */

let phase = "flynn"; // Current animation phase
let flynnIndex = 0; // Flynn command index
let randomIndex = 0; // Random UNIX command index
let unixLoops = 0; // Number of UNIX command cycles completed
let matrixIndex = 0; // Matrix quote index
let rebootCountdown = 5; // Seconds left in reboot countdown
let terminalBuffer = ""; // Accumulated terminal output
let debugFastForward = false; // Debug mode toggle

// Matrix quotes
const matrixLines = [
  "Wake up, Neo...",
  "The Matrix has you...",
  "Follow the white rabbit.",
  "Knock, knock, Neo.",
];

/* =========================
   Utility Functions
   ========================= */

// Sleep helper for async delays
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Scroll terminal container to bottom
function scrollTerminal() {
  const container = document.getElementById("terminal-container");
  container.scrollTop = container.scrollHeight;
}

// Clear terminal content
function clearTerminal() {
  terminalBuffer = "";
  terminal.innerHTML = '<span id="cursor"></span>';
  scrollTerminal();
}

// Reset animation state
function resetAnimation() {
  phase = "flynn";
  flynnIndex = 0;
  randomIndex = 0;
  unixLoops = 0;
  matrixIndex = 0;
  rebootCountdown = 5;
}

/* =========================
   Typing Functions
   ========================= */

// Calculate typing delay for command input
function calculateTypingDelay(char) {
  let delay = 150 + Math.random() * 100; // base delay + jitter
  if (char === " " || /[.,;:!?]/.test(char)) {
    delay += 200 + Math.random() * 200; // extra pause after spaces/punctuation
  }
  if (Math.random() < 0.15) {
    delay += 300 + Math.random() * 300; // hesitation pauses
  }
  if (debugFastForward) delay = 0;
  return delay;
}

// Type a command line character by character
async function typeLine(line) {
  for (let i = 0; i < line.length; i++) {
    const char = line[i] === " " ? "&nbsp;" : line[i];
    terminalBuffer += char;
    terminal.innerHTML = terminalBuffer + '<span id="cursor"></span>';
    await sleep(calculateTypingDelay(line[i]));
  }
  terminalBuffer += "<br>";
  terminal.innerHTML = terminalBuffer + '<span id="cursor"></span>';
  scrollTerminal();
}

// Type an output line (faster)
async function typeOutputLine(line) {
  for (let i = 0; i < line.length; i++) {
    const char = line[i] === " " ? "&nbsp;" : line[i];
    terminalBuffer += char;
    terminal.innerHTML = terminalBuffer + '<span id="cursor"></span>';
    let delay = debugFastForward ? 0 : 30 + Math.random() * 10;
    await sleep(delay);
  }
  terminalBuffer += "<br>";
  terminal.innerHTML = terminalBuffer + '<span id="cursor"></span>';
  scrollTerminal();
}

/* =========================
   Animation Phase Handlers
   ========================= */

// Flynn phase: run scripted commands
async function handleFlynnPhase() {
  const cmd = flynnCommands[flynnIndex];
  flynnIndex++;
  const outputs = flynnOutputs[cmd] || [];
  await typeLine("$ " + cmd);
  for (const line of outputs) {
    await typeOutputLine(line);
  }
  if (flynnIndex >= flynnCommands.length) {
    phase = "unix";
    randomIndex = 0;
  }
}

// UNIX phase: run the TRON-themed commands in order
async function handleUnixPhase() {
  const cmd = randomCommands[randomIndex];
  const outputs = randomOutputs[cmd] || [];
  await typeLine("$ " + cmd);
  for (const line of outputs) {
    await typeOutputLine(line);
  }
  randomIndex++;
  if (randomIndex >= randomCommands.length) {
    randomIndex = 0;
    unixLoops++;
    if (unixLoops >= 1) {
      // after 1 full cycle, switch to matrix
      await typeLine("$ clear");
      await sleep(2000); // dramatic pause
      clearTerminal();
      phase = "matrix";
      matrixIndex = 0;
    }
  }
}

// Matrix phase: display quotes
async function handleMatrixPhase() {
  if (matrixIndex < matrixLines.length) {
    await typeLine(matrixLines[matrixIndex]);
    matrixIndex++;
  } else {
    phase = "reboot";
    rebootCountdown = 5;
    await typeLine("$ reboot -d 5");
  }
}

// Reboot countdown phase
async function handleRebootPhase() {
  if (rebootCountdown > 0) {
    await typeOutputLine(
      `Broadcast message: System reboot in ${rebootCountdown} seconds`
    );
    rebootCountdown--;
    await sleep(1000);
  } else {
    clearTerminal();
    resetAnimation();
  }
}

/* =========================
   Main Animation Loop
   ========================= */

async function loop() {
  while (true) {
    if (phase === "flynn") {
      await handleFlynnPhase();
    } else if (phase === "unix") {
      await handleUnixPhase();
    } else if (phase === "matrix") {
      await handleMatrixPhase();
    } else if (phase === "reboot") {
      await handleRebootPhase();
    }
    await sleep(300 + Math.random() * 700);
  }
}

/* =========================
   Debug Mode Toggle
   ========================= */

window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    debugFastForward = !debugFastForward;
    console.log("Debug fast-forward mode:", debugFastForward);
  }
});

/* =========================
   Start Animation
   ========================= */

loop();
