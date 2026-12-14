/* ---------- Test 1: Controller Test (program the robot) ---------- */
const LEVELS = [
  ["R.....","......","..##..","......","......",".....B"],
  ["R.#...","..#.#.","..#.#.","....#.",".####.","....B."],
  ["R...#.",".##.#.",".#..#.",".#.##.",".#....","...##B"]
];
const ARROWS = { up: "⬆️", down: "⬇️", left: "⬅️", right: "➡️" };
const MOVES = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
let lvl = 0, queue = [], running = false, pos = [0, 0];
const gridEl = document.getElementById("grid"), statusEl = document.getElementById("status1"),
      queueEl = document.getElementById("queue"), levelEl = document.getElementById("level"),
      runBtn = document.getElementById("run"), nextBtn = document.getElementById("next");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const say = (t, c = "") => { statusEl.textContent = t; statusEl.className = "status " + c; };

function findStart() {
  LEVELS[lvl].forEach((row, r) => [...row].forEach((ch, c) => { if (ch === "R") pos = [r, c]; }));
}
function draw(crash = false) {
  gridEl.innerHTML = "";
  LEVELS[lvl].forEach((row, r) => [...row].forEach((ch, c) => {
    const d = document.createElement("div");
    d.className = "cell" + (ch === "#" ? " wall" : "") + (ch === "B" ? " goal" : "");
    d.textContent = ch === "#" ? "🧱" : ch === "B" ? "🔋" : "";
    if (r === pos[0] && c === pos[1]) {
      d.classList.add("robot"); d.textContent = "🤖"; if (crash) d.classList.add("crash");
    }
    gridEl.appendChild(d);
  }));
}
function showQueue() { queueEl.textContent = queue.map((q) => ARROWS[q]).join(" "); }
function resetLevel() { queue = []; running = false; findStart(); draw(); showQueue();
  levelEl.textContent = lvl + 1; nextBtn.hidden = true; runBtn.disabled = false;
  say("Add commands, then press Run."); }

document.querySelectorAll("[data-cmd]").forEach((b) => b.addEventListener("click", () => {
  if (running || queue.length >= 20) return; queue.push(b.dataset.cmd); showQueue();
}));
document.getElementById("clear").addEventListener("click", () => { if (!running) { queue = []; showQueue(); } });
document.getElementById("undo").addEventListener("click", () => { if (!running) { queue.pop(); showQueue(); } });
nextBtn.addEventListener("click", () => { lvl = (lvl + 1) % LEVELS.length; resetLevel(); });

runBtn.addEventListener("click", async () => {
  if (running || !queue.length) return say("Add at least one command first.", "bad");
  running = true; runBtn.disabled = true; findStart(); draw(); say("Controller is running the program...");
  for (const cmd of queue) {
    await sleep(380);
    const nr = pos[0] + MOVES[cmd][0], nc = pos[1] + MOVES[cmd][1];
    const cell = LEVELS[lvl][nr] && LEVELS[lvl][nr][nc];
    if (!cell || cell === "#") {
      draw(true); say("💥 The robot hit a wall! Fix your program.", "bad");
      await sleep(900); findStart(); draw(); running = false; runBtn.disabled = false; return;
    }
    pos = [nr, nc]; draw();
    if (cell === "B") {
      say("🎉 Battery reached! Controller test passed.", "good");
      nextBtn.hidden = false; running = false; return;
    }
  }
  say("The robot stopped before the battery. Try again.", "bad");
  await sleep(700); findStart(); draw(); running = false; runBtn.disabled = false;
});
resetLevel();

/* ---------- Test 2: Parts Sorting (sensors / motors / controllers) ---------- */
const PARTS = [
  ["Camera","Sensors","📷"],["Ultrasonic sensor","Sensors","📡"],["Touch sensor","Sensors","👆"],
  ["Light sensor","Sensors","💡"],["Wheel motor","Motors","🛞"],["Servo motor","Motors","⚙️"],
  ["Gear motor","Motors","🔩"],["Robot arm motor","Motors","🦾"],["Arduino board","Controllers","🧩"],
  ["Microchip","Controllers","🔲"],["Raspberry Pi","Controllers","🖥️"],["Robot brain (CPU)","Controllers","🧠"]
];
let round = 0, score = 0, streak = 0, deck = [];
const partEl = document.getElementById("part"), st2 = document.getElementById("status2"),
      scoreEl = document.getElementById("score"), barEl = document.getElementById("bar"),
      catBtns = document.querySelectorAll("[data-cat]");
function newRound() {
  deck = [...PARTS].sort(() => Math.random() - 0.5).slice(0, 10); round = 0; score = 0; streak = 0;
  st2.textContent = ""; st2.className = "status"; catBtns.forEach((b) => (b.disabled = false));
  document.getElementById("again").hidden = true; showPart();
}
function showPart() {
  const p = deck[round];
  partEl.innerHTML = p[2] + "<small>" + p[0] + "</small>";
  scoreEl.textContent = "Score: " + score + " / 10  ·  Streak: " + streak + " 🔥";
  barEl.style.width = round * 10 + "%";
}
catBtns.forEach((b) => b.addEventListener("click", () => {
  const p = deck[round], ok = b.dataset.cat === p[1];
  if (ok) { score++; streak++; } else streak = 0;
  st2.textContent = ok ? "✅ Correct!" : "❌ It's a part of: " + p[1];
  st2.className = "status " + (ok ? "good" : "bad");
  round++;
  if (round >= 10) {
    barEl.style.width = "100%"; scoreEl.textContent = "Final score: " + score + " / 10";
    partEl.innerHTML = score >= 9 ? "🏆<small>Master Roboticist!</small>" : score >= 6 ? "🤖<small>Good engineer!</small>" : "🔧<small>Keep practicing!</small>";
    catBtns.forEach((x) => (x.disabled = true)); document.getElementById("again").hidden = false;
  } else showPart();
}));
document.getElementById("again").addEventListener("click", newRound);
newRound();
