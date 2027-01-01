/* GRID BOSS — a small, self-contained F1 team principal simulator. */
const STORAGE_KEY = "grid-boss-save-v1";

const teams = [
  { id: "mclaren", name: "McLaren", fullName: "McLaren Formula 1 Team", color: "#ff8700", engine: "Mercedes", budget: 142, reputation: 86, stats: { aero: 94, power: 92, reliability: 90, pit: 88 }, drivers: [{ name: "Lando Norris", number: 4, skill: 92 }, { name: "Oscar Piastri", number: 81, skill: 91 }] },
  { id: "ferrari", name: "Ferrari", fullName: "Scuderia Ferrari HP", color: "#e8002d", engine: "Ferrari", budget: 138, reputation: 88, stats: { aero: 91, power: 94, reliability: 84, pit: 83 }, drivers: [{ name: "Charles Leclerc", number: 16, skill: 92 }, { name: "Lewis Hamilton", number: 44, skill: 90 }] },
  { id: "redbull", name: "Red Bull", fullName: "Oracle Red Bull Racing", color: "#3671c6", engine: "Honda RBPT", budget: 136, reputation: 90, stats: { aero: 95, power: 90, reliability: 86, pit: 92 }, drivers: [{ name: "Max Verstappen", number: 1, skill: 96 }, { name: "Yuki Tsunoda", number: 22, skill: 84 }] },
  { id: "mercedes", name: "Mercedes", fullName: "Mercedes-AMG PETRONAS F1 Team", color: "#27f4d2", engine: "Mercedes", budget: 132, reputation: 84, stats: { aero: 88, power: 93, reliability: 91, pit: 87 }, drivers: [{ name: "George Russell", number: 63, skill: 89 }, { name: "Kimi Antonelli", number: 12, skill: 82 }] },
  { id: "aston", name: "Aston Martin", fullName: "Aston Martin Aramco F1 Team", color: "#229971", engine: "Mercedes", budget: 124, reputation: 73, stats: { aero: 84, power: 88, reliability: 88, pit: 80 }, drivers: [{ name: "Fernando Alonso", number: 14, skill: 89 }, { name: "Lance Stroll", number: 18, skill: 79 }] },
  { id: "alpine", name: "Alpine", fullName: "BWT Alpine F1 Team", color: "#ff87bc", engine: "Renault", budget: 116, reputation: 66, stats: { aero: 80, power: 82, reliability: 84, pit: 78 }, drivers: [{ name: "Pierre Gasly", number: 10, skill: 84 }, { name: "Franco Colapinto", number: 43, skill: 77 }] },
  { id: "haas", name: "Haas", fullName: "MoneyGram Haas F1 Team", color: "#b6babd", engine: "Ferrari", budget: 108, reputation: 59, stats: { aero: 76, power: 86, reliability: 80, pit: 74 }, drivers: [{ name: "Esteban Ocon", number: 31, skill: 81 }, { name: "Oliver Bearman", number: 87, skill: 78 }] },
  { id: "racingbulls", name: "Racing Bulls", fullName: "Visa Cash App Racing Bulls", color: "#6692ff", engine: "Honda RBPT", budget: 106, reputation: 61, stats: { aero: 78, power: 84, reliability: 82, pit: 79 }, drivers: [{ name: "Liam Lawson", number: 30, skill: 79 }, { name: "Isack Hadjar", number: 6, skill: 76 }] },
  { id: "williams", name: "Williams", fullName: "Atlassian Williams Racing", color: "#64c4ff", engine: "Mercedes", budget: 103, reputation: 62, stats: { aero: 74, power: 91, reliability: 83, pit: 75 }, drivers: [{ name: "Alexander Albon", number: 23, skill: 83 }, { name: "Carlos Sainz", number: 55, skill: 86 }] },
  { id: "sauber", name: "Kick Sauber", fullName: "Stake F1 Team Kick Sauber", color: "#52e252", engine: "Ferrari", budget: 99, reputation: 54, stats: { aero: 72, power: 84, reliability: 78, pit: 72 }, drivers: [{ name: "Nico Hulkenberg", number: 27, skill: 80 }, { name: "Gabriel Bortoleto", number: 5, skill: 75 }] }
];

const calendar = [
  { name: "澳洲大獎賽", city: "墨爾本", type: "高速綜合", laps: 58, sprint: false, climate: "晴朗" },
  { name: "中國大獎賽", city: "上海", type: "長直路", laps: 56, sprint: true, climate: "多變" },
  { name: "日本大獎賽", city: "鈴鹿", type: "高速技術", laps: 53, sprint: false, climate: "微雨" },
  { name: "巴林大獎賽", city: "薩基爾", type: "低抓地力", laps: 57, sprint: false, climate: "炎熱" },
  { name: "沙特阿拉伯大獎賽", city: "吉達", type: "街道高速", laps: 50, sprint: false, climate: "清爽" },
  { name: "邁阿密大獎賽", city: "邁阿密", type: "街道綜合", laps: 57, sprint: true, climate: "炎熱" },
  { name: "艾米利亞-羅馬涅大獎賽", city: "伊莫拉", type: "技術賽道", laps: 63, sprint: false, climate: "晴朗" },
  { name: "摩納哥大獎賽", city: "蒙地卡羅", type: "街道低速", laps: 78, sprint: false, climate: "晴朗" },
  { name: "西班牙大獎賽", city: "巴塞隆拿", type: "綜合賽道", laps: 66, sprint: false, climate: "炎熱" },
  { name: "加拿大大獎賽", city: "蒙特利爾", type: "低下壓力", laps: 70, sprint: false, climate: "多變" },
  { name: "奧地利大獎賽", city: "Spielberg", type: "短圈高速", laps: 71, sprint: false, climate: "微雨" },
  { name: "英國大獎賽", city: "Silverstone", type: "高速技術", laps: 52, sprint: false, climate: "多變" },
  { name: "比利時大獎賽", city: "Spa-Francorchamps", type: "高速綜合", laps: 44, sprint: true, climate: "多變" },
  { name: "匈牙利大獎賽", city: "Budapest", type: "低速技術", laps: 70, sprint: false, climate: "炎熱" },
  { name: "荷蘭大獎賽", city: "Zandvoort", type: "高速技術", laps: 72, sprint: false, climate: "多風" },
  { name: "意大利大獎賽", city: "Monza", type: "低下壓力", laps: 53, sprint: false, climate: "晴朗" },
  { name: "阿塞拜疆大獎賽", city: "Baku", type: "街道高速", laps: 51, sprint: false, climate: "多風" },
  { name: "新加坡大獎賽", city: "Marina Bay", type: "街道低速", laps: 62, sprint: false, climate: "炎熱" },
  { name: "美國大獎賽", city: "Austin", type: "綜合賽道", laps: 56, sprint: true, climate: "炎熱" },
  { name: "墨西哥城大獎賽", city: "Mexico City", type: "高海拔", laps: 71, sprint: false, climate: "晴朗" },
  { name: "聖保羅大獎賽", city: "Interlagos", type: "短圈綜合", laps: 71, sprint: true, climate: "多變" },
  { name: "拉斯維加斯大獎賽", city: "Las Vegas", type: "街道高速", laps: 50, sprint: false, climate: "清爽" },
  { name: "卡塔爾大獎賽", city: "Lusail", type: "高速技術", laps: 57, sprint: true, climate: "炎熱" },
  { name: "阿布扎比大獎賽", city: "Yas Marina", type: "綜合賽道", laps: 58, sprint: false, climate: "晴朗" }
];

const pointsForPosition = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
const projects = [
  { id: "aero", icon: "⌁", name: "前翼氣動套件", description: "改善高速彎的下壓力，適合技術型賽道。", cost: 8, dev: 3, stat: "aero", amount: 3 },
  { id: "power", icon: "ϟ", name: "動力單元校準", description: "提升直路加速與排位賽單圈速度。", cost: 10, dev: 3, stat: "power", amount: 3 },
  { id: "reliability", icon: "◇", name: "冷卻系統升級", description: "降低炎熱賽道和高風險策略的故障率。", cost: 7, dev: 2, stat: "reliability", amount: 4 },
  { id: "pit", icon: "↯", name: "進站訓練營", description: "縮短進站時間，令安全車策略更有價值。", cost: 6, dev: 2, stat: "pit", amount: 4 },
  { id: "sim", icon: "◌", name: "高保真模擬器", description: "讓車手更快適應新設定，提升整體團隊信心。", cost: 5, dev: 2, stat: "morale", amount: 5 },
  { id: "facility", icon: "＋", name: "材料實驗室", description: "擴大研發效率，立即獲得額外研發點。", cost: 12, dev: 0, stat: "devPoints", amount: 5 }
];

let selectedTeamId = null;
let state = null;
let toastTimer = null;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const randomBetween = (min, max) => Math.random() * (max - min) + min;
const randomInt = (min, max) => Math.floor(randomBetween(min, max + 1));
const formatMoney = (value) => `£${Math.max(0, value).toFixed(1)}M`;
const pointsFor = (position) => position >= 1 && position <= 10 ? pointsForPosition[position - 1] : 0;
const ordinal = (n) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;
const averageDriverSkill = (team) => team.drivers.reduce((sum, driver) => sum + driver.skill, 0) / team.drivers.length;
const teamById = (id) => teams.find((team) => team.id === id);
const teamStrength = (teamLike) => (teamLike.stats.aero * .29) + (teamLike.stats.power * .28) + (teamLike.stats.reliability * .14) + (teamLike.stats.pit * .08) + (averageDriverSkill(teamLike) * .21);
const currentTrack = () => calendar[state?.round || 0];
const getTeamStandingRows = () => Object.entries(state.standings.teams).map(([id, points]) => ({ team: teamById(id), points })).sort((a, b) => b.points - a.points);
const getDriverStandingRows = () => Object.values(state.standings.drivers).sort((a, b) => b.points - a.points);

const telemetryDefaults = () => ({ battery: true, harvest: true, deploy: true, lapTime: true, gap: true, tyre: true, reliability: true, radio: true });
function ensureRaceModel(raceState) {
  if (!raceState) return;
  raceState.telemetry = { ...telemetryDefaults(), ...(raceState.telemetry || {}) };
  raceState.lap = Number.isFinite(raceState.lap) && raceState.lap > 0 ? raceState.lap : 1;
  raceState.battery = Number.isFinite(raceState.battery) ? clamp(raceState.battery, 0, 100) : 100;
  raceState.qualifyingSession = raceState.qualifyingSession || 1;
  raceState.qualifyingBattery = Number.isFinite(raceState.qualifyingBattery) ? clamp(raceState.qualifyingBattery, 0, 100) : 100;
  raceState.qualifyingTimes = raceState.qualifyingTimes || [];
  raceState.lapHistory = raceState.lapHistory || [];
  raceState.energyUsed = Number.isFinite(raceState.energyUsed) ? raceState.energyUsed : 0;
  raceState.energyHarvested = Number.isFinite(raceState.energyHarvested) ? raceState.energyHarvested : 0;
  raceState.tyreTemp = Number.isFinite(raceState.tyreTemp) ? raceState.tyreTemp : 92;
}

function showToast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function createInitialState(teamId, principalName) {
  const source = teamById(teamId);
  const team = JSON.parse(JSON.stringify(source));
  const teamPoints = {};
  const driverPoints = {};
  teams.forEach((item) => { teamPoints[item.id] = 0; item.drivers.forEach((driver) => { driverPoints[driver.name] = { name: driver.name, number: driver.number, teamId: item.id, points: 0 }; }); });
  return {
    principal: principalName || "Team Principal",
    teamId,
    team,
    round: 0,
    budget: team.budget,
    devPoints: 12,
    morale: 75,
    reputation: team.reputation,
    stats: { ...team.stats },
    drivers: team.drivers.map((driver) => ({ ...driver, morale: 75, form: 0 })),
    standings: { teams: teamPoints, drivers: driverPoints },
    raceResults: [],
    currentRace: null,
    pendingEvent: null,
    screen: "overview",
    seasonOver: false,
    objectives: [
      { label: "車隊積分", target: 120, value: 0, completed: false },
      { label: "至少一次登上頒獎台", target: 1, value: 0, completed: false },
      { label: "研發四項升級", target: 4, value: 0, completed: false }
    ],
    upgradeCount: 0,
    notifications: [`${team.name} 董事會已批准你的任命。`]
  };
}

function initStartScreen() {
  const picker = $("#team-picker");
  picker.innerHTML = teams.map((team) => `
    <button class="team-option" data-team-id="${team.id}" style="--team-color:${team.color}">
      <span class="team-stripe"></span>
      <strong>${team.name}</strong>
      <span>${team.engine} 動力單元</span>
      <span class="rating">綜合評分 ${Math.round(teamStrength(team))}</span>
    </button>
  `).join("");
  $$(".team-option").forEach((button) => button.addEventListener("click", () => {
    selectedTeamId = button.dataset.teamId;
    $$(".team-option").forEach((item) => item.classList.toggle("selected", item === button));
    $("#start-game").disabled = false;
  }));
  $("#principal-name").addEventListener("input", () => { $("#start-game").disabled = !selectedTeamId; });
  $("#start-game").addEventListener("click", startGame);
}

function startGame() {
  const name = $("#principal-name").value.trim() || "Team Principal";
  state = createInitialState(selectedTeamId, name);
  saveState(false);
  $("#start-screen").classList.add("hidden");
  $("#game-shell").classList.remove("hidden");
  render();
  showToast(`你已接管 ${state.team.name}`);
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    state = JSON.parse(saved);
    const source = teamById(state.teamId);
    if (!source) { state = null; return; }
    state.team = state.team || JSON.parse(JSON.stringify(source));
    state.stats = state.stats || { ...source.stats };
    state.drivers = state.drivers || source.drivers.map((driver) => ({ ...driver, morale: 75, form: 0 }));
    state.standings = state.standings || { teams: {}, drivers: {} };
    teams.forEach((item) => { if (state.standings.teams[item.id] == null) state.standings.teams[item.id] = 0; item.drivers.forEach((driver) => { if (!state.standings.drivers[driver.name]) state.standings.drivers[driver.name] = { name: driver.name, number: driver.number, teamId: item.id, points: 0 }; }); });
  } catch (error) { console.warn("Unable to load save", error); state = null; }
}

function exportSave() {
  if (!state) return showToast("目前沒有可匯出的賽季");
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a"); link.download = "grid-boss-save.json"; link.href = URL.createObjectURL(blob); link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000); showToast("存檔已匯出");
}
function importSaveFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const incoming = JSON.parse(reader.result);
      if (!incoming || typeof incoming !== "object" || !incoming.teamId || !Array.isArray(incoming.drivers) || !incoming.standings) throw new Error("invalid");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(incoming)); state = incoming; render(); showToast("存檔已匯入");
    } catch (error) { showToast("存檔格式無效，原有進度沒有改變"); }
  };
  reader.readAsText(file);
}
function saveState(showMessage = true) {
  if (!state) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (showMessage) showToast("進度已儲存到這部裝置");
}

function resetGame() {
  if (!confirm("確定要刪除目前賽季並重新開始嗎？")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = null;
  $("#game-shell").classList.add("hidden");
  $("#start-screen").classList.remove("hidden");
  selectedTeamId = null;
  $$(".team-option").forEach((item) => item.classList.remove("selected"));
  $("#start-game").disabled = true;
  $("#principal-name").value = "";
}

function render() {
  if (!state) return;
  const team = state.team;
  $("#header-team").textContent = team.name;
  $("#principal-label").textContent = state.principal;
  $("#principal-avatar").textContent = state.principal.split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
  $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.screen === state.screen));
  const content = $("#screen-content");
  const renderers = { overview: renderOverview, development: renderDevelopment, race: renderRace, standings: renderStandings, boardroom: renderBoardroom, calendar: renderCalendar, headquarters: renderHeadquarters, tutorial: renderTutorial, history: renderHistory };
  content.innerHTML = (renderers[state.screen] || renderOverview)();
  bindScreenEvents();
}

function pageHeading(eyebrow, title, subtitle, extra = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${subtitle}</p></div>${extra}</div>`;
}

function metricCard(label, value, note, icon, accent) {
  return `<div class="metric-card card" style="--accent:${accent}"><div class="metric-top"><span>${label}</span><span class="metric-icon">${icon}</span></div><div class="metric-value">${value}</div><div class="metric-note">${note}</div></div>`;
}

function renderOverview() {
  if (state.seasonOver) return renderSeasonFinale();
  const race = currentTrack();
  const teamPoints = state.standings.teams[state.teamId] || 0;
  const teamRank = getTeamStandingRows().findIndex((row) => row.team.id === state.teamId) + 1;
  const lastResult = state.raceResults[state.raceResults.length - 1];
  const progress = Math.round((state.round / calendar.length) * 100);
  const topTeams = getTeamStandingRows().slice(0, 5);
  return `${pageHeading("TEAM OPERATIONS", `早晨，${state.principal}`, `${state.team.fullName} · 你的決定會影響整個賽季`, `<div class="season-progress"><span>第 ${state.round + 1} / ${calendar.length} 站</span><div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div><span>${progress}%</span></div>`)}
    <div class="grid grid-4">
      ${metricCard("車隊積分", teamPoints, `目前車隊排名 ${teamRank || "—"}`, "✦", "#5ce1e6")}
      ${metricCard("可用預算", formatMoney(state.budget), "包括本週末贊助收入", "£", "#ffcf67")}
      ${metricCard("車輛評分", Math.round((state.stats.aero + state.stats.power + state.stats.reliability) / 3), "氣動 · 動力 · 可靠性", "ϟ", "#4ca5ff")}
      ${metricCard("車隊士氣", `${Math.round(state.morale)}%`, state.morale >= 70 ? "團隊氣氛穩定" : "需要立即處理內部問題", "♥", state.morale >= 70 ? "#67d59a" : "#ff6f7b")}
    </div>
    <div class="grid grid-2" style="margin-top:16px">
      <div class="card next-race-card">
        <div class="race-label">NEXT RACE · ROUND ${state.round + 1}</div>
        <div class="race-name">${race.name}</div>
        <div class="race-meta">${race.city} · ${race.type}</div>
        <div class="race-facts"><div class="race-fact">圈數<strong>${race.laps}</strong></div><div class="race-fact">天氣<strong>${race.climate}</strong></div><div class="race-fact">週末形式<strong>${race.sprint ? "Sprint" : "標準"}</strong></div></div>
        <div class="race-cta"><button class="primary-button" data-go-screen="race">進入比賽週末 →</button></div>
      </div>
      <div class="card panel">
        <div class="panel-heading"><div><h2>本季目標</h2><p>董事會每站都在重新評估你的表現</p></div><span class="status-chip ${state.reputation >= 75 ? "good" : ""}">${state.reputation >= 75 ? "信任中" : "觀察期"}</span></div>
        ${state.objectives.map((objective) => { const value = objective.label === "車隊積分" ? teamPoints : objective.label.includes("頒獎") ? state.raceResults.filter((result) => result.points >= 15).length : state.upgradeCount; const pct = clamp((value / objective.target) * 100, 0, 100); return `<div class="stat-line"><span>${objective.label}</span><div class="mini-track"><span style="width:${pct}%;--bar:${pct >= 100 ? "var(--green)" : "var(--blue)"}"></span></div><strong>${value}/${objective.target}</strong></div>`; }).join("")}
      </div>
    </div>
    <div class="grid grid-2" style="margin-top:16px">
      <div class="card panel"><div class="panel-heading"><div><h2>最近一站</h2><p>${lastResult ? lastResult.race.name : "賽季尚未開始"}</p></div>${lastResult ? `<span class="status-chip good">已完成</span>` : ""}</div>${lastResult ? `<div class="result-card" style="padding:0;border:0;background:transparent"><div><div class="result-position">${lastResult.position > 20 ? "DNF" : lastResult.position}<small>${lastResult.position <= 20 ? ordinal(lastResult.position) : ""}</small></div><div class="result-headline">${lastResult.position <= 3 ? "登上頒獎台，做得漂亮。" : lastResult.position <= 10 ? "帶回積分，繼續推進。" : "還有速度可以挖掘。"}</div><div class="result-sub">${lastResult.driverName} · ${lastResult.race.city}</div></div><div class="result-points"><strong>+${lastResult.points}</strong><span>世界錦標賽積分</span></div></div>` : `<div class="alert"><strong>準備開始</strong><span>先到「車輛研發」檢查升級方案，然後進入第一站澳洲大獎賽。</span></div>`}</div>
      <div class="card panel"><div class="panel-heading"><div><h2>車隊積分榜</h2><p>前五名車隊</p></div><button class="ghost-button" data-go-screen="standings">查看完整榜單</button></div><div class="table-wrap">${standingsTable(topTeams, "team")}</div></div>
    </div>`;
}

function standingsTable(rows, mode = "team") {
  if (!rows.length) return `<div class="alert">暫時沒有積分資料。</div>`;
  if (mode === "team") return `<table><thead><tr><th>#</th><th>車隊</th><th>積分</th><th>狀態</th></tr></thead><tbody>${rows.map((row, index) => `<tr><td class="rank"><span class="position-badge ${index === 0 ? "gold" : index === 1 ? "silver" : index === 2 ? "bronze" : ""}">${index + 1}</span></td><td><span class="team-dot" style="--team-color:${row.team.color}"></span><strong>${row.team.name}</strong><span class="driver-team">${row.team.engine}</span></td><td><strong>${row.points}</strong></td><td>${row.team.id === state.teamId ? `<span class="status-chip good">你的車隊</span>` : ""}</td></tr>`).join("")}</tbody></table>`;
  return `<table><thead><tr><th>#</th><th>車手</th><th>車隊</th><th>積分</th></tr></thead><tbody>${rows.map((row, index) => { const team = teamById(row.teamId); return `<tr><td class="rank"><span class="position-badge ${index === 0 ? "gold" : index === 1 ? "silver" : index === 2 ? "bronze" : ""}">${index + 1}</span></td><td><div class="driver-cell"><span class="driver-number">#${row.number}</span><strong class="driver-name">${row.name}</strong></div></td><td><span class="team-dot" style="--team-color:${team.color}"></span>${team.name}</td><td><strong>${row.points}</strong></td></tr>`; }).join("")}</tbody></table>`;
}

function renderDevelopment() {
  const stats = [
    ["aero", "氣動效率", state.stats.aero, "#4ca5ff"],
    ["power", "動力單元", state.stats.power, "#ffcf67"],
    ["reliability", "可靠性", state.stats.reliability, "#67d59a"],
    ["pit", "進站執行", state.stats.pit, "#5ce1e6"]
  ];
  return `${pageHeading("CAR DEVELOPMENT", "把速度帶到賽道", `每一個升級都需要預算和研發資源。剩餘研發點 ${state.devPoints}`, `<div class="pill">可用預算 ${formatMoney(state.budget)}</div>`)}
    <div class="grid grid-2">
      <div class="card panel"><div class="panel-heading"><div><h2>目前賽車數據</h2><p>${state.team.name} · ${state.team.engine} 動力單元</p></div><span class="status-chip">基準車型</span></div>${stats.map(([key, label, value, color]) => `<div class="stat-line"><span>${label}</span><div class="mini-track"><span style="width:${value}%;--bar:${color}"></span></div><strong>${value}</strong></div>`).join("")}<div class="alert" style="margin-top:18px"><strong>領隊提示</strong><span>低於 80 的項目會在長賽季中造成明顯劣勢。可靠性會直接影響 DNF 風險，進站執行會影響兩停策略。</span></div></div>
      <div class="card panel"><div class="panel-heading"><div><h2>資源配置</h2><p>研發點數會在每站完成後累積</p></div><span class="status-chip good">${state.devPoints} 點可用</span></div><div class="stat-line"><span>預算</span><div class="mini-track"><span style="width:${clamp((state.budget / 160) * 100, 0, 100)}%;--bar:var(--yellow)"></span></div><strong>${formatMoney(state.budget)}</strong></div><div class="stat-line"><span>車隊士氣</span><div class="mini-track"><span style="width:${state.morale}%;--bar:var(--green)"></span></div><strong>${Math.round(state.morale)}%</strong></div><div class="stat-line"><span>聲望</span><div class="mini-track"><span style="width:${state.reputation}%;--bar:var(--cyan)"></span></div><strong>${Math.round(state.reputation)}</strong></div></div>
    </div>
    <div class="grid grid-3" style="margin-top:16px">${projects.map((project) => { const value = project.stat === "morale" ? state.morale : project.stat === "devPoints" ? state.devPoints : state.stats[project.stat]; const capped = project.stat !== "devPoints" && project.stat !== "morale" && value >= 100; const canBuy = state.budget >= project.cost && state.devPoints >= project.dev && !capped; return `<div class="card upgrade-card"><div class="upgrade-top"><div class="upgrade-icon">${project.icon}</div><span class="status-chip">+${project.amount} ${project.stat === "devPoints" ? "研發點" : project.stat === "morale" ? "士氣" : "評分"}</span></div><h3>${project.name}</h3><p>${project.description}</p><div class="upgrade-footer"><span class="cost">${formatMoney(project.cost)} · ${project.dev} 研發點</span><button class="upgrade-button" data-upgrade="${project.id}" ${canBuy ? "" : "disabled"}>${capped ? "已達上限" : "執行升級"}</button></div></div>`; }).join("")}</div>`;
}

function renderRace() {
  if (state.seasonOver) return renderSeasonFinale();
  const race = currentTrack();
  if (!state.currentRace) return renderRaceBriefing(race);
  if (state.currentRace.stage === "qualifying") return renderQualifying(race);
  if (state.currentRace.stage === "race") return renderLiveRace(race);
  return renderPostRace(race);
}

function renderStrategyPlanner(race) { const plans=[["conservative","保守一停","較低磨損與故障風險，預期位置收益較小"],["aggressive","進攻兩停","較快圈速與新胎優勢，代價是進站時間和預算"]]; return `<div class="card panel" style="margin-top:16px"><div class="panel-heading"><div><h2>賽前策略規劃</h2><p>根據 ${race.climate} 預報、可靠性 ${Math.round(state.stats.reliability)} 及目前胎況估算，結果會受隨機事件影響</p></div></div><div class="event-choices">${plans.map(([id,title,desc])=>`<button class="event-choice" data-strategy-plan="${id}"><strong>${title}</strong><small>${desc}</small></button>`).join("")}</div><div class="alert"><strong>目前方案：${state.strategyPlan || "未選定"}</strong><span>選定後會帶入正賽初始策略。</span></div></div>`; }\n\nfunction renderRaceBriefing(race) {
  return `${pageHeading("RACE CONTROL", `${race.name} · 賽前簡報`, `${race.city} · 第 ${state.round + 1} 站 / ${calendar.length} 站`, `<span class="pill">${race.sprint ? "Sprint 週末" : "標準週末"}</span>`)}
    <div class="grid grid-2">
      <div class="card panel"><div class="panel-heading"><div><h2>賽車設定</h2><p>選擇基礎方向，稍後仍可在比賽中調整</p></div></div>
        <div class="slider-row"><label for="setup-downforce">下壓力</label><input id="setup-downforce" type="range" min="35" max="90" value="62"><output id="setup-downforce-value">62</output></div>
        <div class="slider-row"><label for="setup-balance">煞車平衡</label><input id="setup-balance" type="range" min="42" max="60" value="53"><output id="setup-balance-value">53</output></div>
        <div class="slider-row"><label for="setup-ride">懸掛剛度</label><input id="setup-ride" type="range" min="35" max="85" value="58"><output id="setup-ride-value">58</output></div>
        <div class="form-row"><label for="tire-plan">起步輪胎</label><select id="tire-plan"><option value="soft">軟胎 · 快但易磨</option><option value="medium" selected>中胎 · 平衡</option><option value="hard">硬胎 · 穩定長跑</option></select></div>
        <div class="form-row"><label for="race-risk">基礎風險</label><select id="race-risk"><option value="safe">保守 · 守住可靠性</option><option value="balanced" selected>平衡 · 正常比賽</option><option value="aggressive">進取 · 爭取超車</option></select></div>
        <div class="action-row"><button class="action-button primary" id="begin-weekend">開始週末 →</button></div>
      </div>
      <div class="card panel"><div class="panel-heading"><div><h2>賽道情報</h2><p>策略部門的初步分析</p></div><span class="status-chip">LIVE DATA</span></div>
        <div class="race-name" style="font-size:22px">${race.name}</div><div class="race-meta">${race.city} · ${race.type}</div>
        <div class="race-facts" style="margin-top:20px"><div class="race-fact">圈數<strong>${race.laps}</strong></div><div class="race-fact">預計進站<strong>${race.type.includes("街道") ? "1–2 次" : "1 次"}</strong></div><div class="race-fact">天氣<strong>${race.climate}</strong></div></div>
        <div class="alert" style="margin-top:20px"><strong>三段天氣預報</strong><span>賽前 ${race.climate} · 排位 ${race.climate === "多變" ? "雲層增加" : race.climate} · 正賽 ${race.climate === "微雨" || race.climate === "多變" ? "間中微雨" : race.climate}</span></div><div class="alert" style="margin-top:20px"><strong>策略建議</strong><span>${race.climate === "多變" || race.climate === "微雨" ? "天氣可能改變，保留一套備用輪胎，安全車出現時要快速反應。" : "賽道狀況穩定，可以把資源放在節奏與輪胎壽命。"}</span></div>
      </div>
    </div>${renderStrategyPlanner(race)}`;
}

function renderQualifying(race) {
  const c = state.currentRace;
  ensureRaceModel(c);
  const session = c.qualifyingSession || 1;
  const sessionLabel = `Q${session}`;
  const currentSessionTimes = c.qualifyingTimes.filter((item) => item.session === sessionLabel);
  const currentBest = currentSessionTimes.length ? `${Math.min(...currentSessionTimes.map((item) => item.lapTime)).toFixed(3)}s` : "—";
  const modes = [
    ["safe", "保守", "留住電量，圈速較慢，失誤風險最低"],
    ["standard", "標準", "正常部署，兼顧圈速和電量"],
    ["push", "全力沖刺", "最大化單圈性能，直接爭取前排" ]
  ];
  const previous = c.qualifyingTimes.length ? c.qualifyingTimes.slice().reverse().map((item) => logLine({ time: item.session, text: `${item.modeLabel} · ${item.lapTime.toFixed(3)}s · ${item.batteryEnd}% 電量` })).join("") : c.log.map(logLine).join("");
  return `${pageHeading("RACE CONTROL", `${race.name} · 排位賽 ${sessionLabel}`, `${race.city} · 每個飛行圈都可以選擇是否全力沖刺`, `<span class="pill">${sessionLabel} / 3</span>`)}
    <div class="grid grid-2"><div class="card panel"><div class="panel-heading"><div><h2>${sessionLabel} 飛行圈</h2><p>排位賽使用獨立電池，進入下一節會重新充滿</p></div><span class="status-chip good">QUALIFYING MODE</span></div>
      <div class="race-facts"><div class="race-fact">目前電量<strong>${Math.round(c.qualifyingBattery)}%</strong></div><div class="race-fact">本節最好圈速<strong>${currentBest}</strong></div><div class="race-fact">已完成<strong>${session - 1} / 3</strong></div></div>
      <div class="progress-track" style="height:10px;margin:18px 0 16px"><div class="progress-fill" style="width:${c.qualifyingBattery}%"></div></div>
      <div class="event-choices qualifying-choices">${modes.map(([value, title, desc]) => `<button class="event-choice" data-qualifying-mode="${value}"><strong>${title}</strong><small>${desc}</small></button>`).join("")}</div>
      <div class="alert" style="margin-top:16px"><strong>領隊提示</strong><span>${session === 3 ? "Q3 是最後一次機會，想爭取前排可以選全力沖刺。" : "每一節排位都有獨立電池，現在保留電量不會帶到下一節。"}</span></div>
    </div><div class="card panel"><div class="panel-heading"><div><h2>排位紀錄</h2><p>車隊工程師會記錄每一次飛行圈</p></div></div><div class="log-box">${previous}</div>${session === 3 && c.qualifyingTimes.length >= 2 ? `<div class="alert" style="margin-top:16px"><strong>目前預測</strong><span>全力沖刺有機會改善單圈，但會增加鎖輪和失誤風險。你可以自行決定最後一圈是否押注。</span></div>` : ""}</div></div>`;
}

function setupSummary(setup) {
  return `<div class="stat-line"><span>下壓力</span><div class="mini-track"><span style="width:${setup.downforce}%;--bar:var(--blue)"></span></div><strong>${setup.downforce}</strong></div><div class="stat-line"><span>煞車平衡</span><div class="mini-track"><span style="width:${setup.balance}%;--bar:var(--yellow)"></span></div><strong>${setup.balance}</strong></div><div class="stat-line"><span>懸掛剛度</span><div class="mini-track"><span style="width:${setup.ride}%;--bar:var(--cyan)"></span></div><strong>${setup.ride}</strong></div><div class="alert" style="margin-top:14px"><strong>輪胎</strong><span>${setup.tire === "soft" ? "軟胎" : setup.tire === "hard" ? "硬胎" : "中胎"} · ${setup.risk === "aggressive" ? "進取風險" : setup.risk === "safe" ? "保守風險" : "平衡風險"}</span></div>`;
}

function renderLiveRace(race) {
  const c = state.currentRace;
  ensureRaceModel(c);
  const progress = clamp(((c.lap - 1) / race.laps) * 100, 0, 100);
  const telemetry = c.telemetry;
  const telemetryCards = [
    ["battery", "電池", `${Math.round(c.battery)}%`, "目前可部署電量", "#5ce1e6"],
    ["harvest", "本圈回收", `+${Math.round(c.lastHarvest || 0)}%`, "煞車與收油回充", "#67d59a"],
    ["deploy", "本圈部署", `-${Math.round(c.lastDeploy || 0)}%`, "ERS 輸出", "#ffcf67"],
    ["lapTime", "上一圈", c.lastLapTime ? `${c.lastLapTime.toFixed(3)}s` : "—", "模擬圈速", "#4ca5ff"],
    ["gap", "前車差距", `${c.gap.toFixed(1)}s`, "賽道位置", "#4ca5ff"],
    ["tyre", "輪胎狀態", `${Math.round(c.tyreLife)}% / ${Math.round(c.tyreTemp)}°C`, "壽命 / 溫度", "#ff9e7a"],
    ["reliability", "車況可靠性", `${Math.round(c.reliability)}%`, "故障風險指標", "#67d59a"]
  ].filter(([key]) => telemetry[key]).map(([key, label, value, note, accent]) => metricCard(label, value, note, "·", accent)).join("");
  const modeOptions = [["harvest", "回收", "盡量收油和煞車，增加電池"], ["balanced", "平衡", "小量部署，保留電量"], ["deploy", "部署", "明顯加速，消耗中量電量"], ["overtake", "超車", "最大部署，爭取立即超車"]];
  const selectedDriver = state.drivers[0];
  return `${pageHeading("RACE CONTROL", `${race.name} · 第 ${c.lap} 圈`, `${race.city} · 逐圈車隊指令 · ${selectedDriver.name} 正在駕駛`, `<span class="pill">LAP ${c.lap} / ${race.laps}</span>`)}
    <div class="card panel" style="margin-bottom:16px"><div class="panel-heading"><div><h2>逐圈遙測</h2><p>${c.weather} · ${c.tyreLabel} · ${c.pitStops} 次進站</p></div><span class="status-chip ${c.position <= 10 ? "good" : ""}">P${c.position > 20 ? "DNF" : c.position}</span></div><div class="progress-track" style="height:10px"><div class="progress-fill" style="width:${progress}%"></div></div><div class="grid grid-4" style="margin-top:14px">${telemetryCards || `<div class="alert">請在下方選擇要顯示的遙測資料。</div>`}</div></div>
    <div class="card panel" style="margin-bottom:16px;overflow-x:auto"><div class="panel-heading"><div><h2>即時排名與無線電</h2><p>每圈決策後更新 · 我的車以青色標示</p></div><span class="status-chip ${c.safetyCar ? "good" : ""}">${c.safetyCar ? "安全車出動" : "綠旗"}</span></div><div class="table-wrap"><table><thead><tr><th>位置</th><th>車手</th><th>車隊</th><th>狀態</th></tr></thead><tbody>${Array.from({length:5},(_,i)=>{const p=clamp(c.position+i-2,1,20);const mine=p===c.position;return `<tr style="${mine ? "background:rgba(92,225,230,.12)" : ""}"><td><strong>${p}</strong></td><td>${mine ? state.drivers[0].name : "對手車手 " + p}</td><td>${mine ? state.team.name : "其他車隊"}</td><td>${mine ? "我的車" : p<c.position ? "前車" : "後車"}</td></tr>`}).join("")}</tbody></table></div><div class="alert" style="margin-top:12px"><strong>車手無線電</strong><span>${c.log?.length ? c.log[c.log.length-1].text : "等待工程師訊息"}</span></div></div><div class="grid grid-2"><div class="card panel"><div class="panel-heading"><div><h2>第 ${c.lap} 圈指令</h2><p>設定後按一次，模擬器只會推進一圈</p></div><span class="status-chip">MANUAL LAP CONTROL</span></div>
      <div class="form-row"><label for="ers-mode">ERS 電量模式</label><select id="ers-mode">${modeOptions.map(([value, title, desc]) => `<option value="${value}">${title} · ${desc}</option>`).join("")}</select></div>
      <div class="form-row"><label for="lap-pace">輪胎節奏</label><select id="lap-pace"><option value="conserve">保護輪胎</option><option value="standard" selected>標準節奏</option><option value="push">進攻節奏</option></select></div>
      <div class="form-row"><label for="lap-pit">進站指令</label><select id="lap-pit"><option value="stay" selected>留在賽道</option><option value="pit">本圈進站</option></select></div>
      <div class="form-row"><label for="lap-driver">車手指令</label><select id="lap-driver"><option value="manage" selected>管理差距</option><option value="attack">尋找超車機會</option><option value="defend">防守位置</option><option value="team">服從車隊策略</option></select></div>
      <div class="action-row"><button class="action-button primary" data-race-action="lap">執行第 ${c.lap} 圈 →</button></div>
      <div class="alert" style="margin-top:15px"><strong>ERS 模式</strong><span>回收會增加電池但犧牲圈速。部署和超車會消耗電池，煞車及收油會在每圈結束時自動回充。</span></div>
    </div><div class="card panel"><div class="panel-heading"><div><h2>顯示遙測項目</h2><p>你可以自行選擇要在上方顯示的資料</p></div></div><div class="telemetry-toggle-list">${[["battery", "電池百分比"], ["harvest", "本圈回收量"], ["deploy", "本圈部署量"], ["lapTime", "上一圈圈速"], ["gap", "前車差距"], ["tyre", "輪胎壽命與溫度"], ["reliability", "車況可靠性"], ["radio", "工程師訊息"]].map(([key, label]) => `<label class="telemetry-toggle"><input type="checkbox" data-telemetry="${key}" ${telemetry[key] ? "checked" : ""}><span>${label}</span></label>`).join("")}</div><div class="panel-heading" style="margin-top:18px"><div><h2>工程通訊</h2><p>最新圈段紀錄</p></div></div>${telemetry.radio ? `<div class="log-box">${c.log.slice().reverse().slice(0, 8).map(logLine).join("")}</div>` : `<div class="alert">工程師訊息已隱藏。你仍然可以繼續執行每一圈。</div>`}</div></div>`;
}

function buildRaceReport() {
  const c = state.currentRace;
  const result = state.raceResults[state.raceResults.length - 1];
  const teamPoints = state.standings.teams[state.teamId] || 0;
  const bestLap = c.lastLapTime ? c.lastLapTime.toFixed(3) + "s" : "未記錄";
  const events = (c.log || []).filter((x) => /安全車|天氣|進站|ERS|輪胎/.test(x.text)).slice(-8).map((x) => `- ${x.time} ${x.text}`).join("\n");
  return `GRID BOSS 賽事戰報\n${result.race.name} · ${result.race.city}\n我的車：${result.driverName} P${result.position > 20 ? "DNF" : result.position}，本場 +${result.points} 分\n車隊本場：+${result.teamPoints} 分，賽季累計：${teamPoints} 分\n最快/最近圈速：${bestLap}\n進站：${c.pitStops || 0} 次 · ERS 消耗：${Math.round(c.energyUsed || 0)}% · 回收：${Math.round(c.energyHarvested || 0)}%\n天氣：${result.weather}\n關鍵紀錄:\n${events || "- 暫無特殊事件"}`;
}
function downloadRaceReportImage() {
  const text = buildRaceReport();
  const canvas = document.createElement("canvas");
  canvas.width = 1200; canvas.height = 760;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#5ce1e6"; ctx.font = "bold 34px sans-serif"; ctx.fillText("GRID BOSS · RACE REPORT", 48, 64);
  ctx.fillStyle = "#f4f7fb"; ctx.font = "22px sans-serif";
  text.split("\n").forEach((line, index) => ctx.fillText(line, 56, 120 + index * 34));
  const link = document.createElement("a");
  link.download = `grid-boss-race-report-${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("戰報圖片已下載");
}
function copyRaceReport() {
  const text = buildRaceReport();
  navigator.clipboard?.writeText(text).then(() => showToast("戰報已複製")).catch(() => showToast("請手動選取戰報文字"));
}
function renderPostRace(race) {
  const c = state.currentRace;
  const result = state.raceResults[state.raceResults.length - 1];
  const nextText = state.round + 1 >= calendar.length ? "查看賽季總結" : "返回賽季總覽";
  return `${pageHeading("RACE CONTROL", `${race.name} · 比賽結束`, `${race.city} · 車隊頻道已關閉，現在檢討結果`, `<span class="status-chip good">CHEQUERED FLAG</span>`)}
    <div class="card result-card"><div><div class="result-position">${result.position > 20 ? "DNF" : result.position}<small>${result.position <= 20 ? ordinal(result.position) : ""}</small></div><div class="result-headline">${result.position <= 3 ? "頒獎台完成，整個車隊都值得掌聲。" : result.position <= 10 ? "帶回寶貴積分。" : result.position > 20 ? "這站未能完成，下一站重新來過。" : "速度還在，結果可以更好。"}</div><div class="result-sub">${result.driverName} · ${race.name} · ${result.weather}</div></div><div class="result-points"><strong>+${result.points}</strong><span>車手積分 · 車隊 +${result.teamPoints}</span></div><button class="action-button primary" data-copy-report>複製完整戰報</button><button class="action-button" data-download-report>下載戰報圖片</button></div>
    <div class="grid grid-2" style="margin-top:16px"><div class="card panel"><div class="panel-heading"><div><h2>工程總結</h2><p>本週末的關鍵紀錄</p></div></div><div class="log-box">${c.log.slice().reverse().map(logLine).join("")}</div><div class="race-facts" style="margin-top:16px"><div class="race-fact">完成圈數<strong>${c.lapHistory?.length || 0} 圈</strong></div><div class="race-fact">進站<strong>${c.pitStops} 次</strong></div><div class="race-fact">ERS 回收<strong>+${Math.round(c.energyHarvested || 0)}%</strong></div><div class="race-fact">ERS 部署<strong>-${Math.round(c.energyUsed || 0)}%</strong></div><div class="race-fact">消耗預算<strong>${formatMoney(result.cost)}</strong></div><div class="race-fact">贊助收入<strong>+${formatMoney(result.revenue)}</strong></div></div></div>${state.pendingEvent ? renderEventCard() : `<div class="card panel"><div class="panel-heading"><div><h2>下一步</h2><p>研發部門已準備好迎接下一站</p></div></div><div class="alert"><strong>賽季進度</strong><span>你可以先到車輛研發分配資源，再返回總覽查看車隊排名。</span></div><div class="action-row"><button class="action-button primary" data-continue-season>${nextText} →</button><button class="action-button" data-go-screen="development">查看研發</button></div></div>`}</div>`;
}

function renderEventCard() {
  const event = state.pendingEvent;
  return `<div class="event-card"><h3>${event.title}</h3><p>${event.body}</p><div class="event-choices">${event.choices.map((choice, index) => `<button class="event-choice" data-event-choice="${index}"><strong>${choice.title}</strong><small>${choice.description}</small></button>`).join("")}</div></div>`;
}

function logLine(line) {
  return `<div class="log-line"><span class="log-time">${line.time}</span><span>${line.text}</span></div>`;
}

function trainDriver() {
  if (state.budget < 2) return showToast("預算不足，無法安排車手訓練");
  state.budget -= 2;
  state.drivers[0].morale = clamp(state.drivers[0].morale + 4, 20, 100);
  state.drivers[0].form = clamp(state.drivers[0].form + 1, -8, 8);
  state.notifications.push(`車手訓練完成：${state.drivers[0].name} 士氣提升，下一站狀態更穩定。`);
  saveState(false); render(); showToast("車手訓練已完成");
}
function renderHistory() {
  const rows = state.raceResults.slice().reverse().map((r) => `<div class="card panel" style="margin-bottom:12px"><div class="panel-heading"><div><h2>第 ${r.round} 站 · ${r.race.name}</h2><p>${r.race.city} · ${r.race.type}</p></div><span class="status-chip good">${r.position > 20 ? "DNF" : "P" + r.position}</span></div><div class="race-facts"><div class="race-fact">車手積分<strong>+${r.points}</strong></div><div class="race-fact">車隊積分<strong>+${r.teamPoints}</strong></div><div class="race-fact">天氣<strong>${r.weather || r.race.climate}</strong></div><div class="race-fact">進站<strong>${r.pitStops ?? "—"}</strong></div></div><div class="action-row"><button class="action-button primary" data-go-screen="race">重新開啟戰報流程 →</button></div></div>`).join("");
  return pageHeading("RACE ARCHIVE","賽事檔案","所有資料來自已完成賽事與現有存檔") + (rows || '<div class="alert">完成第一站後，這裡會顯示賽事檔案。</div>');
}
function renderTutorial() {
  const tips = [["ERS 電量","回收增加電池但會犧牲圈速，部署消耗電量換取位置，超車模式效果最大。"],["輪胎節奏","保護輪胎延長壽命，進攻節奏更快但磨損和故障風險更高。"],["進站策略","進站會重置輪胎狀態並損失位置，安全車或輪胎接近臨界時更值得執行。"],["天氣預報","賽前、排位和正賽預報可信度不同，微雨會降低圈速並改變胎耗。"],["安全車","安全車會壓縮車距，適合在低成本時進站或部署策略，但比賽節奏會改變。"]];
  return pageHeading("RACE SCHOOL","新手策略提示","熟手可以略過，所有提示都不會改變存檔") + `<div class="grid grid-2">${tips.map(([title,body]) => `<div class="card panel"><h2>${title}</h2><p>${body}</p></div>`).join("")}</div><div class="action-row"><button class="action-button primary" data-go-screen="headquarters">返回車隊總部</button></div>`;
}
function renderHeadquarters() {
  const next = currentTrack();
  const points = state.standings.teams[state.teamId] || 0;
  const last = state.raceResults[state.raceResults.length - 1];
  return pageHeading("TEAM HQ", `${state.team.name} 車隊總部`, "一頁掌握整個賽季的營運、預算和下一站準備") +
    `<div class="grid grid-4">${metricCard("可用預算", formatMoney(state.budget), "研發與賽事收入", "£", "#ffcf67")}${metricCard("研發點", state.devPoints, "可投資升級", "⌁", "#4ca5ff")}${metricCard("士氣", Math.round(state.morale) + "%", "車隊氣氛", "♥", "#67d59a")}${metricCard("可靠性", Math.round(state.stats.reliability), "故障風險指標", "◇", "#5ce1e6")}</div>
    <div class="grid grid-2" style="margin-top:16px"><div class="card panel"><div class="panel-heading"><div><h2>賽季進度</h2><p>第 ${state.round + 1} / ${calendar.length} 站</p></div><span class="pill">${points} 車隊積分</span></div><div class="progress-track"><div class="progress-fill" style="width:${(state.round/calendar.length)*100}%"></div></div><div class="race-facts" style="margin-top:18px"><div class="race-fact">車手積分<strong>${state.standings.drivers[state.drivers[0].name]?.points || 0}</strong></div><div class="race-fact">已完成<strong>${state.raceResults.length} 站</strong></div><div class="race-fact">升級<strong>${state.upgradeCount}</strong></div></div></div>
    <div class="card panel"><div class="panel-heading"><div><h2>下一站預報</h2><p>${next.name} · ${next.city}</p></div><span class="status-chip good">${next.climate}</span></div><p>${next.type} · ${next.laps} 圈 · ${next.sprint ? "Sprint 週末" : "標準週末"}</p><div class="action-row"><button class="action-button primary" data-go-screen="race">開始下一站 →</button><button class="action-button" data-train-driver>安排車手訓練 (£2M)</button><button class="action-button" data-go-screen="calendar">查看賽曆</button></div></div></div>
    <div class="card panel" style="margin-top:16px"><div class="panel-heading"><div><h2>最近賽果</h2><p>車隊戰績摘要</p></div></div>${last ? `<div class="result-card"><div><div class="result-position">${last.position > 20 ? "DNF" : "P" + last.position}</div><div class="result-headline">${last.race.name}</div><div class="result-sub">${last.weather} · ${last.points} 分</div></div></div>` : '<div class="alert">尚未完成賽事，準備迎接第一站。</div>'}</div>`;
}
function renderCalendar() {
  const rows = calendar.map((race, index) => {
    const done = index < state.round;
    const current = index === state.round;
    const cls = done ? "good" : current ? "active" : "";
    return `<div class="card panel" style="margin-bottom:10px"><div class="panel-heading"><div><h2>第 ${index + 1} 站 · ${race.name}</h2><p>${race.city} · ${race.type} · ${race.laps} 圈 · ${race.climate}</p></div><span class="status-chip ${cls}">${done ? "已完成" : current ? "目前賽事" : "未開始"}</span></div>${current ? '<button class="action-button" data-skip-race>跳過整站並模擬結果</button>' : ""}</div>`;
  }).join("");
  return pageHeading("SEASON CALENDAR", "賽事日程", "管理 24 站賽季，完整比賽或快速模擬下一站") + rows;
}

function skipRace() {
  if (!state || state.seasonOver) return;
  const race = currentTrack();
  const strength = teamStrength({ stats: state.stats, drivers: state.drivers });
  const position = clamp(Math.round(14 - (strength - 75) * .35 + randomBetween(-2, 2)), 1, 20);
  const points = pointsFor(position);
  state.standings.teams[state.teamId] = (state.standings.teams[state.teamId] || 0) + points;
  state.standings.drivers[state.drivers[0].name].points += points;
  state.budget += 2 + points * .2;
  state.morale = clamp(state.morale + (position <= 10 ? 2 : -2), 20, 100);
  state.raceResults.push({ round: state.round + 1, race, driverName: state.drivers[0].name, position, points, teamPoints: points, revenue: 2 + points * .2, cost: 1, weather: race.climate });
  state.round += 1;
  state.seasonOver = state.round >= calendar.length;
  state.screen = "calendar";
  saveState(false);
  render();
  showToast(`已模擬 ${race.name}：P${position}，+${points} 分`);
}

function renderStandings() {
  const teamRows = getTeamStandingRows();
  const driverRows = getDriverStandingRows();
  const teamRank = teamRows.findIndex((row) => row.team.id === state.teamId) + 1;
  return `${pageHeading("CHAMPIONSHIP", "世界錦標賽", `第 ${state.round} 站完成 · ${state.team.name} 目前排名 ${teamRank || "—"}`)}
    <div class="grid grid-2"><div class="card panel"><div class="panel-heading"><div><h2>車隊積分榜</h2><p>Constructor Championship</p></div><span class="pill">${teamRows.length} 車隊</span></div><div class="table-wrap">${standingsTable(teamRows, "team")}</div></div><div class="card panel"><div class="panel-heading"><div><h2>車手積分榜</h2><p>Driver Championship</p></div><span class="pill">${driverRows.length} 車手</span></div><div class="table-wrap">${standingsTable(driverRows, "driver")}</div></div></div>
    <div class="card panel" style="margin-top:16px"><div class="panel-heading"><div><h2>你的比賽紀錄</h2><p>每一站的策略結果</p></div></div>${state.raceResults.length ? `<div class="table-wrap"><table><thead><tr><th>站次</th><th>大獎賽</th><th>車手</th><th>位置</th><th>積分</th><th>天氣</th></tr></thead><tbody>${state.raceResults.slice().reverse().map((result) => `<tr><td>${result.round}</td><td><strong>${result.race.name}</strong><span class="driver-team">${result.race.city}</span></td><td>${result.driverName}</td><td><strong>${result.position > 20 ? "DNF" : `P${result.position}`}</strong></td><td><strong>${result.points}</strong></td><td>${result.weather}</td></tr>`).join("")}</tbody></table></div>` : `<div class="alert">完成第一站後，這裡會顯示你的賽事歷史。</div>`}</div>`;
}

function renderBoardroom() {
  const teamPoints = state.standings.teams[state.teamId] || 0;
  const teamRank = getTeamStandingRows().findIndex((row) => row.team.id === state.teamId) + 1;
  const expectation = state.team.id === "mclaren" || state.team.id === "ferrari" || state.team.id === "redbull" ? "爭取世界冠軍" : state.team.id === "mercedes" ? "重返前四" : "穩定進入積分區";
  return `${pageHeading("THE BOARDROOM", "董事會與車隊文化", "聲望、士氣和預算同樣決定你能否留任", `<span class="status-chip ${state.reputation >= 70 ? "good" : "bad"}">${state.reputation >= 70 ? "董事會支持" : "壓力上升"}</span>`)}
    <div class="grid grid-3"><div class="card panel"><div class="panel-heading"><div><h2>董事會信任</h2><p>根據近期結果更新</p></div></div><div class="finale-number" style="font-size:47px">${Math.round(state.reputation)}</div><div class="progress-track" style="margin-top:13px"><div class="progress-fill" style="width:${state.reputation}%;background:linear-gradient(90deg,var(--yellow),var(--green))"></div></div><p style="color:var(--muted);font-size:11px;line-height:1.5;margin:13px 0 0">目標：${expectation}。得分、升級和處理事件都會影響評價。</p></div><div class="card panel"><div class="panel-heading"><div><h2>車隊士氣</h2><p>車手與工程師的整體狀態</p></div></div><div class="finale-number" style="font-size:47px;color:var(--green)">${Math.round(state.morale)}%</div><div class="progress-track" style="margin-top:13px"><div class="progress-fill" style="width:${state.morale}%;background:linear-gradient(90deg,var(--cyan),var(--green))"></div></div><p style="color:var(--muted);font-size:11px;line-height:1.5;margin:13px 0 0">好的士氣能降低比賽失誤，連續失利或過度冒險會令團隊疲憊。</p></div><div class="card panel"><div class="panel-heading"><div><h2>合約狀況</h2><p>賽季結束時會進行評估</p></div></div><div class="metric-value" style="margin-top:8px">${teamRank ? `P${teamRank}` : "—"}</div><p style="color:var(--muted);font-size:11px;line-height:1.5;margin:8px 0 0">${teamPoints} 車隊積分 · 已完成 ${state.round} 站。${state.reputation >= 80 ? "你的職位非常穩固。" : state.reputation >= 65 ? "目前表現符合預期。" : "需要盡快扭轉局勢。"}</p></div></div>
    <div class="grid grid-2" style="margin-top:16px"><div class="card panel"><div class="panel-heading"><div><h2>車手狀態</h2><p>把你的車手帶到最佳狀態</p></div></div>${state.drivers.map((driver) => `<div class="driver-cell" style="padding:13px 0;border-bottom:1px solid var(--line)"><span class="driver-number">#${driver.number}</span><div style="flex:1"><strong class="driver-name">${driver.name}</strong><span class="driver-team">能力 ${driver.skill} · 目前士氣 ${Math.round(driver.morale)}%</span></div><span class="status-chip ${driver.morale >= 70 ? "good" : "bad"}">${driver.morale >= 70 ? "穩定" : "低落"}</span></div>`).join("")}</div><div class="card panel"><div class="panel-heading"><div><h2>最近通知</h2><p>來自董事會與工程團隊</p></div></div><div class="log-box">${(state.notifications || []).slice().reverse().map((message, index) => logLine({ time: `#${(state.notifications.length - index).toString().padStart(2, "0")}`, text: message })).join("")}</div></div></div>`;
}

function renderSeasonFinale() {
  const teamRows = getTeamStandingRows();
  const teamRank = teamRows.findIndex((row) => row.team.id === state.teamId) + 1;
  const teamPoints = state.standings.teams[state.teamId] || 0;
  return `${pageHeading("SEASON COMPLETE", "方格旗落下", "2025 賽季已經完成，董事會正在等待你的報告", `<span class="status-chip good">FINAL REPORT</span>`)}<div class="card season-finale"><div class="finale-number">P${teamRank}</div><h2>${state.team.name} 車隊賽季總結</h2><p>你帶領車隊完成 24 站賽季，累積 <strong style="color:var(--text)">${teamPoints} 分</strong>。可以保留目前存檔，或者重新選擇另一支車隊挑戰。</p><div class="action-row" style="justify-content:center"><button class="action-button primary" data-reset-from-finale>開始新賽季</button><button class="action-button" data-go-screen="standings">查看完整排名</button></div></div>`;
}

function bindScreenEvents() {
  $$('[data-go-screen]').forEach((button) => button.addEventListener("click", () => { state.screen = button.dataset.goScreen; closeMobileMenu(); render(); }));
  $$('[data-upgrade]').forEach((button) => button.addEventListener("click", () => buyUpgrade(button.dataset.upgrade)));
  $("#begin-weekend")?.addEventListener("click", startWeekend);
  $$('[data-qualifying-mode]').forEach((button) => button.addEventListener("click", () => runQualifyingLap(button.dataset.qualifyingMode)));
  $$('[data-race-action]').forEach((button) => button.addEventListener("click", () => advanceRace(button.dataset.raceAction)));
  $$('[data-telemetry]').forEach((input) => input.addEventListener("change", () => {
    if (!state.currentRace) return;
    ensureRaceModel(state.currentRace);
    state.currentRace.telemetry[input.dataset.telemetry] = input.checked;
    saveState(false);
    render();
  }));
  $("[data-event-choice]").forEach((button) => button.addEventListener("click", () => resolveEvent(Number(button.dataset.eventChoice))));\n  $("[data-skip-race]")?.addEventListener("click", skipRace);
  $("[data-continue-season]")?.addEventListener("click", continueSeason);
  $("[data-reset-from-finale]")?.addEventListener("click", resetGame);\n  $("[data-copy-report]")?.addEventListener("click", copyRaceReport);\n  $("[data-train-driver]")?.addEventListener("click", trainDriver);\n  $("[data-strategy-plan]").forEach((button) => button.addEventListener("click", () => { state.strategyPlan = button.dataset.strategyPlan; saveState(false); render(); showToast("策略方案已選定"); }));\n  $("[data-download-report]")?.addEventListener("click", downloadRaceReportImage);
  ["downforce", "balance", "ride"].forEach((key) => { const input = $(`#setup-${key}`); input?.addEventListener("input", () => { $(`#setup-${key}-value`).textContent = input.value; }); });
}

function startWeekend() {
  const race = currentTrack();
  const setup = { downforce: Number($("#setup-downforce").value), balance: Number($("#setup-balance").value), ride: Number($("#setup-ride").value), tire: $("#tire-plan").value, risk: $("#race-risk").value };\n  if (state.strategyPlan === "conservative") { setup.tire = "hard"; setup.risk = "safe"; }\n  if (state.strategyPlan === "aggressive") { setup.tire = "soft"; setup.risk = "aggressive"; }
  const trackAeroBias = race.type.includes("高速") || race.type.includes("技術") ? 1 : 0;
  const forecast = [{ phase: "賽前", condition: race.climate, confidence: 72 }, { phase: "排位", condition: race.climate === "多變" ? "雲層增加" : race.climate, confidence: 64 }, { phase: "正賽", condition: race.climate === "微雨" || race.climate === "多變" ? "間中微雨" : race.climate, confidence: 58 }];\n  const setupFit = 100 - (Math.abs(setup.downforce - (trackAeroBias ? 70 : 55)) * .4) - (Math.abs(setup.ride - (race.type.includes("街道") ? 48 : 60)) * .2);
  const practicePace = teamStrength({ stats: state.stats, drivers: state.drivers }) + (setupFit - 75) * .12 + randomBetween(-3, 3);
  const weather = race.climate === "多變" || race.climate === "微雨" ? (Math.random() > .5 ? "乾地，雲層增加" : "間中微雨") : race.climate;
  state.currentRace = {
    stage: "qualifying", setup, practicePace, weather, qualifyingSession: 1, qualifyingBattery: 100, qualifyingTimes: [],
    lap: 1, position: 10, gap: randomBetween(1.2, 2.4), battery: 100, lastHarvest: 0, lastDeploy: 0, lastLapTime: 0,
    energyUsed: 0, energyHarvested: 0, tyreLife: setup.tire === "soft" ? 88 : setup.tire === "hard" ? 100 : 95,
    tyreTemp: 91, tyreLabel: setup.tire === "soft" ? "軟胎" : setup.tire === "hard" ? "硬胎" : "中胎", pitStops: 0,
    reliability: state.stats.reliability, lapHistory: [], telemetry: telemetryDefaults(), log: [
      { time: "FP1", text: `工程師：${race.city}的基準圈速已完成，車輛平衡 ${Math.round(setupFit)}%。` },
      { time: "FP2", text: `策略：${weather}，${setup.tire === "soft" ? "軟胎起步會提供攻擊窗口。" : "目前輪胎計劃能應付長距離。"}` },
      { time: "BOX", text: `車手回報：${state.drivers[0].name}表示前軸感覺${setup.downforce >= 65 ? "穩定" : "靈活"}。` }
    ]
  };
  state.screen = "race";
  state.budget = Math.max(0, state.budget - 1.3);
  render();
  showToast("週末已開始，排位賽 Q1 等待你的電量指令");
}

function runQualifyingLap(mode) {
  const c = state.currentRace;
  ensureRaceModel(c);
  const race = currentTrack();
  const session = c.qualifyingSession || 1;
  const modeInfo = {
    safe: { label: "保守", battery: 8, pace: -1.1, risk: 0.002 },
    standard: { label: "標準", battery: 18, pace: .25, risk: 0.006 },
    push: { label: "全力沖刺", battery: 36, pace: 2.15, risk: 0.014 }
  }[mode] || { label: "標準", battery: 18, pace: .25, risk: 0.006 };
  const base = teamStrength({ stats: state.stats, drivers: state.drivers });
  const setupFit = 100 - (Math.abs(c.setup.downforce - 68) * .45) - (Math.abs(c.setup.ride - 56) * .2);
  const weatherPenalty = c.weather.includes("微雨") ? -2.4 : c.weather.includes("雲層") ? -.4 : 0;
  const pace = base + (setupFit - 75) * .15 + modeInfo.pace + weatherPenalty + randomBetween(-2.4, 2.4);
  const lapTime = clamp(92.8 - (pace - 75) * .25 + randomBetween(-.18, .18), 86.4, 99.9);
  c.qualifyingBattery = clamp(100 - modeInfo.battery, 0, 100);
  c.qualifyingTimes.push({ session: `Q${session}`, mode: mode, modeLabel: modeInfo.label, lapTime, batteryEnd: Math.round(c.qualifyingBattery) });
  c.log.push({ time: `Q${session}`, text: `${state.drivers[0].name} ${modeInfo.label}完成飛行圈，圈速 ${lapTime.toFixed(3)} 秒，剩餘排位電量 ${Math.round(c.qualifyingBattery)}%。` });
  if (Math.random() < modeInfo.risk) c.log.push({ time: `Q${session}`, text: "工程師：這圈有輕微鎖輪，下一節可以選擇保守一點。" });
  if (session < 3) {
    c.qualifyingSession += 1;
    c.qualifyingBattery = 100;
    render();
    showToast(`Q${session} 完成，${session === 1 ? "Q2" : "Q3"} 電池已重新充滿`);
    return;
  }
  const pushCount = c.qualifyingTimes.filter((item) => item.mode === "push").length;
  const best = Math.min(...c.qualifyingTimes.map((item) => item.lapTime));
  const finalPace = base + (setupFit - 75) * .17 + pushCount * 1.1 + (best < 89 ? 2 : 0) + randomBetween(-2.5, 2.5);
  c.qualifyingPosition = clamp(Math.round(12 - ((finalPace - 76) * .45) + randomBetween(-1.5, 1.5)), 1, 20);
  c.position = c.qualifyingPosition;
  c.lap = 1;
  c.battery = 100;
  c.lastHarvest = 0;
  c.lastDeploy = 0;
  c.lastLapTime = 0;
  c.log.push({ time: "GRID", text: `排位完成：${state.drivers[0].name} 以 P${c.qualifyingPosition} 起步，最佳圈 ${best.toFixed(3)} 秒。` });
  c.stage = "race";
  render();
  showToast(`排位完成：P${c.qualifyingPosition} · 正賽每圈電量控制開始`);
}

function advanceRace() {
  const c = state.currentRace;
  const race = currentTrack();
  ensureRaceModel(c);
  const ersMode = $("#ers-mode")?.value || "balanced";
  const paceMode = $("#lap-pace")?.value || "standard";
  const pitMode = $("#lap-pit")?.value || "stay";
  const driverMode = $("#lap-driver")?.value || "manage";
  const ersInfo = {
    harvest: { label: "回收", requested: 0, pace: -1.15, harvest: 12 },
    balanced: { label: "平衡", requested: 4, pace: .15, harvest: 6 },
    deploy: { label: "部署", requested: 11, pace: 1.05, harvest: 3.5 },
    overtake: { label: "超車", requested: 18, pace: 2.1, harvest: 2 }
  }[ersMode] || { label: "平衡", requested: 4, pace: .15, harvest: 6 };
  const paceInfo = { conserve: { label: "保護輪胎", pace: -.7, wear: .72 }, standard: { label: "標準節奏", pace: 0, wear: 1 }, push: { label: "進攻節奏", pace: .65, wear: 1.42 } }[paceMode] || { label: "標準節奏", pace: 0, wear: 1 };
  const driverInfo = { manage: { label: "管理差距", pace: 0, wear: 1 }, attack: { label: "尋找超車", pace: .42, wear: 1.12 }, defend: { label: "防守位置", pace: -.18, wear: 1.08 }, team: { label: "服從車隊策略", pace: .08, wear: .95 } }[driverMode] || { label: "管理差距", pace: 0, wear: 1 };
  const batteryStart = c.battery;
  const actualDeploy = Math.min(c.battery, ersInfo.requested);
  const harvest = ersInfo.harvest + (paceMode === "conserve" ? 2.5 : 0) + state.stats.reliability / 50 + randomBetween(-1.2, 1.2);
  c.battery = clamp(c.battery - actualDeploy + harvest, 0, 100);
  c.lastHarvest = Math.max(0, harvest);
  c.lastDeploy = actualDeploy;
  c.energyUsed += actualDeploy;
  c.energyHarvested += c.lastHarvest;
  const driver = state.drivers[0];
  const driverForm = (driver.skill + driver.form) / 100;
  const trackModifier = race.type.includes("街道") && c.setup.ride < 55 ? .97 : race.type.includes("高速") && c.setup.downforce > 75 ? .98 : 1;
  const basePerformance = ((state.stats.aero * .32 + state.stats.power * .28 + state.stats.reliability * .1 + state.stats.pit * .08 + driver.skill * .22) / 100) * driverForm * trackModifier;
  const traffic = c.gap < .8 && driverMode === "attack" ? .45 : 0;
  const performance = basePerformance + (ersInfo.pace * .045) + (paceInfo.pace * .025) + (driverInfo.pace * .02) + traffic;
  const movement = Math.round((performance - .76) * 4 + randomBetween(-.9, .9));
  const safetyCar = Math.random() < .025;
  if (safetyCar) c.log.push({ time: `L${c.lap}`, text: "賽道消息：安全車出動，所有車手差距被壓縮。" });
  c.position = safetyCar ? clamp(c.position + randomInt(-1, 1), 1, 20) : clamp(c.position - movement, 1, 20);
  const pitLoss = pitMode === "pit" ? Math.max(1, Math.round(2.5 - state.stats.pit / 85)) : 0;
  if (pitMode === "pit") {
    c.pitStops += 1;
    c.position = clamp(c.position + pitLoss, 1, 20);
    c.tyreLife = 100;
    c.tyreTemp = 88;
    c.tyreLabel = c.tyreLabel === "軟胎" ? "中胎" : c.tyreLabel === "中胎" ? "硬胎" : "中胎";
  } else {
    const wear = (1.22 * paceInfo.wear * driverInfo.wear) + (ersMode === "overtake" ? .45 : ersMode === "deploy" ? .2 : 0) + randomBetween(-.18, .22);
    c.tyreLife = clamp(c.tyreLife - wear, 0, 100);
    c.tyreTemp = clamp(c.tyreTemp + (paceMode === "push" ? 3.2 : 1.2) + (ersMode === "harvest" ? -2.2 : 0) + randomBetween(-1.4, 1.4), 72, 118);
  }
  c.gap = clamp(c.gap + randomBetween(-.22, .24) - (ersMode === "overtake" ? .22 : ersMode === "deploy" ? .09 : 0) + (driverMode === "defend" ? .12 : 0), .2, 8);
  c.reliability = clamp(c.reliability - randomBetween(.04, .22) - (ersMode === "overtake" ? .2 : 0) - (paceMode === "push" ? .14 : 0), 0, 100);
  const baseLapTime = 91.6 - (performance - .75) * 18 - (ersInfo.pace * .6) - (paceInfo.pace * .35) - (driverInfo.pace * .22) + (pitMode === "pit" ? 8.8 : 0) + randomBetween(-.35, .35);
  c.lastLapTime = clamp(baseLapTime, 84, 110);
  c.lapHistory.push({ lap: c.lap, ersMode, modeLabel: ersInfo.label, paceMode, pitMode, driverMode, batteryStart: Math.round(batteryStart), batteryEnd: Math.round(c.battery), harvested: Math.round(c.lastHarvest * 10) / 10, deployed: Math.round(actualDeploy * 10) / 10, lapTime: c.lastLapTime, position: c.position, tyreLife: Math.round(c.tyreLife) });
  c.log.push({ time: `L${c.lap}`, text: `${ersInfo.label} · ${paceInfo.label} · ${driverInfo.label}${pitMode === "pit" ? " · 進站完成" : ""}，圈速 ${c.lastLapTime.toFixed(3)} 秒，電量 ${Math.round(batteryStart)}% → ${Math.round(c.battery)}%。` });
  const failureChance = .0012 + (100 - c.reliability) / 5200 + (c.tyreTemp > 110 ? .006 : 0) + (c.tyreLife < 5 ? .004 : 0) + (ersMode === "overtake" ? .0012 : 0);
  if (Math.random() < failureChance) {
    c.position = 21;
    c.log.push({ time: `L${c.lap}`, text: "工程師：紅旗警報，車輛失去動力，這場比賽無法繼續。" });
    c.stage = "postRace";
    finishRace(true);
    return;
  }
  if (c.lap >= race.laps) {
    c.stage = "postRace";
    finishRace(false);
  } else {
    c.lap += 1;
    render();
    showToast(`第 ${c.lap - 1} 圈完成 · ${ersInfo.label} · 電量 ${Math.round(c.battery)}%`);
  }
}

function simulateOtherDrivers(userPositions) {
  const userNames = new Set(state.drivers.map((driver) => driver.name));
  const candidates = [];
  teams.forEach((team) => team.drivers.forEach((driver) => {
    if (!userNames.has(driver.name)) candidates.push({ ...driver, teamId: team.id, score: teamStrength(team) + driver.skill * .15 + randomBetween(-8, 8) });
  }));
  candidates.sort((a, b) => b.score - a.score);
  const occupied = new Set(userPositions.filter((position) => position >= 1 && position <= 20));
  const available = Array.from({ length: 20 }, (_, index) => index + 1).filter((position) => !occupied.has(position));
  return candidates.map((driver, index) => ({ ...driver, position: available[index] || 20 }));
}

function finishRace(dnf) {
  const c = state.currentRace;
  const race = currentTrack();
  const p1 = dnf ? 21 : c.position;
  const p2 = dnf ? (Math.random() > .5 ? 21 : clamp(c.position + randomInt(2, 6), 2, 20)) : clamp(c.position + randomInt(1, 5), 2, 20);
  const userPositions = [p1, p2];
  const aiResults = simulateOtherDrivers(userPositions);
  const allResults = [
    { name: state.drivers[0].name, number: state.drivers[0].number, teamId: state.teamId, position: p1 },
    { name: state.drivers[1].name, number: state.drivers[1].number, teamId: state.teamId, position: p2 },
    ...aiResults
  ];
  const driverPoints = allResults.map((result) => ({ ...result, points: pointsFor(result.position) }));
  const userMain = driverPoints[0];
  const userTeamPoints = driverPoints.filter((result) => result.teamId === state.teamId).reduce((sum, result) => sum + result.points, 0);
  allResults.forEach((result) => {
    if (!state.standings.drivers[result.name]) state.standings.drivers[result.name] = { name: result.name, number: result.number, teamId: result.teamId, points: 0 };
    state.standings.drivers[result.name].points += result.points;
    state.standings.teams[result.teamId] = (state.standings.teams[result.teamId] || 0) + result.points;
  });
  const revenue = 2.5 + userTeamPoints * .48 + (p1 <= 3 ? 2 : 0);
  const cost = 1.8 + c.pitStops * .55;
  state.budget = Math.max(0, state.budget + revenue - cost);
  state.devPoints += 2 + (p1 <= 10 ? 1 : 0);
  state.morale = clamp(state.morale + (p1 <= 3 ? 7 : p1 <= 10 ? 3 : dnf ? -10 : -2), 20, 100);
  state.reputation = clamp(state.reputation + (p1 <= 3 ? 4 : p1 <= 10 ? 1 : dnf ? -4 : -1), 20, 100);
  state.drivers[0].morale = clamp(state.drivers[0].morale + (p1 <= 10 ? 3 : -3), 20, 100);
  state.drivers[1].morale = clamp(state.drivers[1].morale + (p2 <= 10 ? 2 : -2), 20, 100);
  state.drivers[0].form = clamp(state.drivers[0].form + (p1 <= 5 ? 2 : -1), -8, 8);
  state.drivers[1].form = clamp(state.drivers[1].form + (p2 <= 5 ? 2 : -1), -8, 8);
  const result = { round: state.round + 1, race, driverName: userMain.name, position: userMain.position, points: userMain.points, teamPoints: userTeamPoints, revenue, cost, weather: c.weather };
  state.raceResults.push(result);
  state.objectives[0].value = state.standings.teams[state.teamId];
  state.objectives[0].completed = state.objectives[0].value >= state.objectives[0].target;
  state.objectives[1].value = state.raceResults.filter((item) => item.points >= 15).length;
  state.objectives[1].completed = state.objectives[1].value >= state.objectives[1].target;
  state.objectives[2].value = state.upgradeCount;
  state.objectives[2].completed = state.objectives[2].value >= state.objectives[2].target;
  state.notifications.push(`${race.name}完成：${dnf ? "車輛未能完賽" : `P${p1} 帶回 ${userTeamPoints} 分`}，本週末淨收入 ${formatMoney(revenue - cost)}。`);
  if (Math.random() < .48) state.pendingEvent = generateEvent(p1, c.pitStops);
  if (state.round + 1 >= calendar.length) state.seasonOver = true;
  saveState(false);
  render();
}

function generateEvent(position, pitStops) {
  const events = [
    { title: "車手要求更多支援", body: `${state.drivers[0].name}認為目前的設定方向過於保守，希望工程團隊在下一站給予更大自由度。`, choices: [{ title: "支持車手，讓他主導設定", description: "士氣 +6，可靠性 -1" , effect: () => { state.morale += 6; state.stats.reliability -= 1; } }, { title: "維持現有流程", description: "士氣 -2，聲望 +1", effect: () => { state.morale -= 2; state.reputation += 1; } }] },
    { title: "贊助商帶來曝光機會", body: "贊助商希望在下一站安排一次大型活動，會消耗工程師時間，但能增加收入。", choices: [{ title: "接受活動", description: "預算 +£5M，士氣 -3", effect: () => { state.budget += 5; state.morale -= 3; } }, { title: "拒絕活動，專注比賽", description: "可靠性 +2，預算不變", effect: () => { state.stats.reliability += 2; } }] },
    { title: "工廠發現輕量化機會", body: "材料團隊找到一個可以提前投入的輕量化方案，會佔用一部分現金流。", choices: [{ title: "立即投入", description: "預算 -£6M，氣動 +2", effect: () => { state.budget -= 6; state.stats.aero += 2; } }, { title: "等下一個研發窗口", description: "研發點 +2", effect: () => { state.devPoints += 2; } }] },
    { title: "車隊需要穩定軍心", body: position > 15 ? "連續幾站未能進入積分區，媒體開始質疑車隊方向。" : "車隊正在上升，工程師希望確保每個人都保持專注。", choices: [{ title: "公開支持團隊", description: "士氣 +8，聲望 +1", effect: () => { state.morale += 8; state.reputation += 1; } }, { title: "設定更高目標", description: "士氣 -3，聲望 +3", effect: () => { state.morale -= 3; state.reputation += 3; } }] }
  ];
  return events[randomInt(0, events.length - 1)];
}

function resolveEvent(index) {
  if (!state.pendingEvent) return;
  const choice = state.pendingEvent.choices[index];
  choice.effect();
  state.budget = Math.max(0, state.budget);
  state.morale = clamp(state.morale, 20, 100);
  state.reputation = clamp(state.reputation, 20, 100);
  state.stats.aero = clamp(state.stats.aero, 1, 100);
  state.stats.reliability = clamp(state.stats.reliability, 1, 100);
  state.notifications.push(`董事會事件已處理：${choice.title}`);
  state.pendingEvent = null;
  saveState(false);
  render();
  showToast("決定已記錄到董事會報告");
}

function buyUpgrade(projectId) {
  const project = projects.find((item) => item.id === projectId);
  if (!project || state.budget < project.cost || state.devPoints < project.dev) return;
  state.budget -= project.cost;
  state.devPoints -= project.dev;
  if (project.stat === "morale") state.morale = clamp(state.morale + project.amount, 20, 100);
  else if (project.stat === "devPoints") state.devPoints += project.amount;
  else state.stats[project.stat] = clamp(state.stats[project.stat] + project.amount, 1, 100);
  state.upgradeCount += 1;
  state.objectives[2].value = state.upgradeCount;
  state.objectives[2].completed = state.upgradeCount >= state.objectives[2].target;
  state.notifications.push(`研發完成：${project.name}，${project.stat === "morale" ? `士氣提升至 ${Math.round(state.morale)}%` : project.stat === "devPoints" ? `獲得 ${project.amount} 研發點` : `${project.stat} +${project.amount}`}。`);
  saveState(false);
  render();
  showToast(`${project.name}已完成`);
}

function continueSeason() {
  if (state.round + 1 >= calendar.length) { state.seasonOver = true; state.screen = "overview"; render(); return; }
  state.round += 1;
  state.currentRace = null;
  state.pendingEvent = null;
  state.screen = "overview";
  state.morale = clamp(state.morale + 1, 20, 100);
  saveState(false);
  render();
}

function closeMobileMenu() { $("#sidebar")?.classList.remove("open"); }

function bindGlobalEvents() {
  $("#save-game").addEventListener("click", () => saveState(true));
  $("#reset-game").addEventListener("click", resetGame);
  $("#mobile-menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));\n  $("#export-save")?.addEventListener("click", exportSave);\n  $("#import-save")?.addEventListener("change", (event) => importSaveFile(event.target.files[0]));
  $$(".nav-item").forEach((item) => item.addEventListener("click", () => { state.screen = item.dataset.screen; closeMobileMenu(); render(); }));
}

initStartScreen();
loadState();
if (state) { $("#start-screen").classList.add("hidden"); $("#game-shell").classList.remove("hidden"); bindGlobalEvents(); render(); } else { bindGlobalEvents(); }
