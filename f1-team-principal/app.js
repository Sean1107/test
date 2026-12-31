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
  const renderers = { overview: renderOverview, development: renderDevelopment, race: renderRace, standings: renderStandings, boardroom: renderBoardroom };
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

function renderRaceBriefing(race) {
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
        <div class="alert" style="margin-top:20px"><strong>策略建議</strong><span>${race.climate === "多變" || race.climate === "微雨" ? "天氣可能改變，保留一套備用輪胎，安全車出現時要快速反應。" : "賽道狀況穩定，可以把資源放在節奏與輪胎壽命。"}</span></div>
      </div>
    </div>`;
}

function renderQualifying(race) {
  const c = state.currentRace;
  return `${pageHeading("RACE CONTROL", `${race.name} · 排位賽`, `${race.city} · FP1 已完成，車手正在等待出場`, `<span class="pill">準備排位</span>`)}
    <div class="grid grid-2"><div class="card panel"><div class="panel-heading"><div><h2>練習回報</h2><p>你的工程團隊已完成第一輪分析</p></div><span class="status-chip good">SETUP LOCKED</span></div><div class="log-box">${c.log.map(logLine).join("")}</div><div class="alert" style="margin-top:16px"><strong>最後決定</strong><span>排位賽可以使用更高的引擎模式。較高風險會增加抓住前排的機會，但也會消耗可靠性。</span></div><div class="action-row"><button class="action-button primary" id="run-qualifying">模擬排位賽 →</button></div></div><div class="card panel"><div class="panel-heading"><div><h2>目前設定</h2><p>你在賽前簡報中選擇的方向</p></div></div>${setupSummary(c.setup)}<div class="driver-note"><div class="driver-cell"><span class="driver-number">#${state.drivers[0].number}</span><strong class="driver-name">${state.drivers[0].name}</strong></div><div class="driver-cell" style="margin-top:12px"><span class="driver-number">#${state.drivers[1].number}</span><strong class="driver-name">${state.drivers[1].name}</strong></div></div></div></div>`;
}

function setupSummary(setup) {
  return `<div class="stat-line"><span>下壓力</span><div class="mini-track"><span style="width:${setup.downforce}%;--bar:var(--blue)"></span></div><strong>${setup.downforce}</strong></div><div class="stat-line"><span>煞車平衡</span><div class="mini-track"><span style="width:${setup.balance}%;--bar:var(--yellow)"></span></div><strong>${setup.balance}</strong></div><div class="stat-line"><span>懸掛剛度</span><div class="mini-track"><span style="width:${setup.ride}%;--bar:var(--cyan)"></span></div><strong>${setup.ride}</strong></div><div class="alert" style="margin-top:14px"><strong>輪胎</strong><span>${setup.tire === "soft" ? "軟胎" : setup.tire === "hard" ? "硬胎" : "中胎"} · ${setup.risk === "aggressive" ? "進取風險" : setup.risk === "safe" ? "保守風險" : "平衡風險"}</span></div>`;
}

function renderLiveRace(race) {
  const c = state.currentRace;
  const phaseLabels = ["起步階段", "中段攻防", "輪胎窗口", "最後衝刺"];
  const progress = clamp((c.phase / 4) * 100, 0, 100);
  const choices = c.phase === 0 ? [["push", "爭取起步位置", "冒險搶攻，可能在第一圈贏得數個位置"], ["standard", "保持標準節奏", "保護輪胎並觀察前車動態"], ["save", "保護輪胎", "讓對手先消耗，為後段留資源"]] : c.phase === 1 ? [["push", "進攻超車", "使用高引擎模式追擊前車"], ["standard", "維持節奏", "在 DRS 距離內等待機會"], ["pit", "提早進站", "切換到乾淨賽道，承受較長的後段"]] : c.phase === 2 ? [["push", "延長進攻", "如果輪胎仍然健康，可以再壓一段"], ["standard", "準備正常進站", "平衡位置與輪胎壽命"], ["pit", "現在進站", "執行計劃中的進站，考驗 pit crew"]] : [["push", "最後衝刺", "把所有性能放到最後幾圈"], ["standard", "穩住結果", "避免不必要的失誤"], ["save", "安全帶回終點", "降低 DNF 風險，確保積分"]];
  return `${pageHeading("RACE CONTROL", `${race.name} · 比賽進行中`, `${race.city} · ${phaseLabels[c.phase]} · 你的指令會影響結果`, `<span class="pill">LAP ${c.lap} / ${race.laps}</span>`)}
    <div class="card panel" style="margin-bottom:16px"><div class="panel-heading"><div><h2>車隊頻道</h2><p>${c.weather} · ${c.tireLabel} · ${c.pitStops} 次進站</p></div><span class="status-chip ${c.position <= 10 ? "good" : ""}">P${c.position > 20 ? "DNF" : c.position}</span></div><div class="progress-track" style="height:10px"><div class="progress-fill" style="width:${progress}%"></div></div><div class="race-facts"><div class="race-fact">上一段指令<strong>${c.driverOrder || "守住位置"}</strong></div><div class="race-fact">目前位置<strong>${c.position > 20 ? "DNF" : `P${c.position}`}</strong></div><div class="race-fact">與前車差距<strong>${c.gap.toFixed(1)}s</strong></div><div class="race-fact">輪胎狀態<strong>${Math.round(c.tyreLife)}%</strong></div><div class="race-fact">可靠性<strong>${Math.round(c.reliability)}%</strong></div><div class="race-fact">ERS 電量<strong>${Math.round(c.ers ?? 100)}%</strong></div></div></div>
    <div class="grid grid-2"><div class="card panel"><div class="panel-heading"><div><h2>下一個指令</h2><p>選擇後會推進一段比賽</p></div></div><div class="form-row"><label for="driver-order">車手指令</label><select id="driver-order"><option value="hold">守住位置</option><option value="attack">主動進攻</option><option value="manage">管理輪胎</option><option value="team">讓車／車隊優先</option></select></div><div class="form-row"><label for="ers-mode">ERS 模式</label><select id="ers-mode"><option value="harvest">回收 · +12%</option><option value="balanced" selected>平衡 · 維持</option><option value="deploy">部署 · -18%</option><option value="overtake">超車 · -30%</option></select></div><div class="event-choices">${choices.map(([value, title, desc]) => `<button class="event-choice race-choice" data-race-action="${value}"><strong>${title}</strong><small>${desc}</small></button>`).join("")}</div><div class="alert" style="margin-top:15px"><strong>策略部門</strong><span>${c.phase === 2 && c.tyreLife < 45 ? "輪胎已接近臨界點，進站會比繼續留在賽道安全。" : c.position <= 5 ? "你現在在爭冠區域，任何決定都會放大收益與代價。" : "保持冷靜，先看清楚前車和輪胎差距。"}</span></div></div><div class="card panel"><div class="panel-heading"><div><h2>比賽紀錄</h2><p>即時工程通訊</p></div></div><div class="log-box">${c.log.slice().reverse().map(logLine).join("")}</div></div></div>`;
}

function renderPostRace(race) {
  const c = state.currentRace;
  const result = state.raceResults[state.raceResults.length - 1];
  const nextText = state.round + 1 >= calendar.length ? "查看賽季總結" : "返回賽季總覽";
  return `${pageHeading("RACE CONTROL", `${race.name} · 比賽結束`, `${race.city} · 車隊頻道已關閉，現在檢討結果`, `<span class="status-chip good">CHEQUERED FLAG</span>`)}
    <div class="card result-card"><div><div class="result-position">${result.position > 20 ? "DNF" : result.position}<small>${result.position <= 20 ? ordinal(result.position) : ""}</small></div><div class="result-headline">${result.position <= 3 ? "頒獎台完成，整個車隊都值得掌聲。" : result.position <= 10 ? "帶回寶貴積分。" : result.position > 20 ? "這站未能完成，下一站重新來過。" : "速度還在，結果可以更好。"}</div><div class="result-sub">${result.driverName} · ${race.name} · ${result.weather}</div></div><div class="result-points"><strong>+${result.points}</strong><span>車手積分 · 車隊 +${result.teamPoints}</span></div></div>
    <div class="grid grid-2" style="margin-top:16px"><div class="card panel"><div class="panel-heading"><div><h2>工程總結</h2><p>本週末的關鍵紀錄</p></div></div><div class="log-box">${c.log.slice().reverse().map(logLine).join("")}</div><div class="race-facts" style="margin-top:16px"><div class="race-fact">進站<strong>${c.pitStops} 次</strong></div><div class="race-fact">消耗預算<strong>${formatMoney(result.cost)}</strong></div><div class="race-fact">贊助收入<strong>+${formatMoney(result.revenue)}</strong></div></div></div>${state.pendingEvent ? renderEventCard() : `<div class="card panel"><div class="panel-heading"><div><h2>下一步</h2><p>研發部門已準備好迎接下一站</p></div></div><div class="alert"><strong>賽季進度</strong><span>你可以先到車輛研發分配資源，再返回總覽查看車隊排名。</span></div><div class="action-row"><button class="action-button primary" data-continue-season>${nextText} →</button><button class="action-button" data-go-screen="development">查看研發</button></div></div>`}</div>`;
}

function renderEventCard() {
  const event = state.pendingEvent;
  return `<div class="event-card"><h3>${event.title}</h3><p>${event.body}</p><div class="event-choices">${event.choices.map((choice, index) => `<button class="event-choice" data-event-choice="${index}"><strong>${choice.title}</strong><small>${choice.description}</small></button>`).join("")}</div></div>`;
}

function logLine(line) {
  return `<div class="log-line"><span class="log-time">${line.time}</span><span>${line.text}</span></div>`;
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
  $("#run-qualifying")?.addEventListener("click", runQualifying);
  $$('[data-race-action]').forEach((button) => button.addEventListener("click", () => advanceRace(button.dataset.raceAction)));
  $$('[data-event-choice]').forEach((button) => button.addEventListener("click", () => resolveEvent(Number(button.dataset.eventChoice))));
  $("[data-continue-season]")?.addEventListener("click", continueSeason);
  $("[data-reset-from-finale]")?.addEventListener("click", resetGame);
  ["downforce", "balance", "ride"].forEach((key) => { const input = $(`#setup-${key}`); input?.addEventListener("input", () => { $(`#setup-${key}-value`).textContent = input.value; }); });
}

function startWeekend() {
  const race = currentTrack();
  const setup = { downforce: Number($("#setup-downforce").value), balance: Number($("#setup-balance").value), ride: Number($("#setup-ride").value), tire: $("#tire-plan").value, risk: $("#race-risk").value };
  const trackAeroBias = race.type.includes("高速") || race.type.includes("技術") ? 1 : 0;
  const setupFit = 100 - (Math.abs(setup.downforce - (trackAeroBias ? 70 : 55)) * .4) - (Math.abs(setup.ride - (race.type.includes("街道") ? 48 : 60)) * .2);
  const practicePace = teamStrength({ stats: state.stats, drivers: state.drivers }) + (setupFit - 75) * .12 + randomBetween(-3, 3);
  const weather = race.climate === "多變" || race.climate === "微雨" ? (Math.random() > .5 ? "乾地，雲層增加" : "間中微雨") : race.climate;
  state.currentRace = { stage: "qualifying", setup, practicePace, weather, lap: 0, phase: 0, position: 10, gap: randomBetween(1.2, 2.4), tyreLife: setup.tire === "soft" ? 82 : setup.tire === "hard" ? 96 : 90, tyreLabel: setup.tire === "soft" ? "軟胎" : setup.tire === "hard" ? "硬胎" : "中胎", pitStops: 0, reliability: state.stats.reliability, ers: 100, ersMode: "balanced", log: [
    { time: "FP1", text: `工程師：${race.city}的基準圈速已完成，車輛平衡 ${Math.round(setupFit)}%。` },
    { time: "FP2", text: `策略：${weather}，${setup.tire === "soft" ? "軟胎起步會提供攻擊窗口。" : "目前輪胎計劃能應付長距離。"}` },
    { time: "BOX", text: `車手回報：${state.drivers[0].name}表示前軸感覺${setup.downforce >= 65 ? "穩定" : "靈活"}。` }
  ] };
  state.screen = "race";
  state.budget = Math.max(0, state.budget - 1.3);
  render();
  showToast("週末已開始，練習數據正在上傳");
}

function runQualifying() {
  const c = state.currentRace;
  const skill = averageDriverSkill(state.team);
  const setupFit = 100 - (Math.abs(c.setup.downforce - 68) * .45) - (Math.abs(c.setup.ride - 56) * .2);
  const riskBonus = c.setup.risk === "aggressive" ? 2.5 : c.setup.risk === "safe" ? -1.2 : .5;
  const pace = teamStrength({ stats: state.stats, drivers: state.drivers }) + (setupFit - 75) * .15 + riskBonus + randomBetween(-4, 4) + (skill - 85) * .05;
  c.qualifyingPosition = clamp(Math.round(12 - ((pace - 76) * .45) + randomBetween(-1.5, 1.5)), 1, 20);
  c.position = c.qualifyingPosition;
  c.lap = 0;
  c.phase = 0;
  c.gap = Math.max(.25, randomBetween(.3, 1.8));
  c.log.push({ time: "Q3", text: `排位完成：${state.drivers[0].name} 排在 P${c.qualifyingPosition}，單圈差距 ${c.gap.toFixed(3)} 秒。` });
  c.stage = "race";
  render();
  showToast(`排位完成：P${c.qualifyingPosition} · 正賽即將開始`);
}

function advanceRace(action) {
  const c = state.currentRace;
  const race = currentTrack();
  const phase = c.phase;
  const paceModifier = (action === "push" ? 1.25 : action === "save" ? .58 : action === "pit" ? .88 : 1) * (ersMode === "deploy" ? 1.05 : ersMode === "overtake" ? 1.1 : ersMode === "harvest" ? .96 : 1);
  const riskModifier = action === "push" ? .028 : action === "pit" ? .006 : .012;
  const driverForm = (state.drivers[0].skill + state.drivers[0].form) / 100;
  const trackModifier = race.type.includes("街道") && c.setup.ride < 55 ? .97 : race.type.includes("高速") && c.setup.downforce > 75 ? .98 : 1;
  const performance = ((state.stats.aero * .32 + state.stats.power * .28 + state.stats.reliability * .1 + state.stats.pit * .08 + state.drivers[0].skill * .22) / 100) * paceModifier * driverForm * trackModifier;
  const movement = Math.round((performance - .76) * 14 + randomBetween(-1.7, 1.7));
  c.position = clamp(c.position - movement, 1, 20);
  if (action === "pit") {
    c.pitStops += 1;
    c.position = clamp(c.position + Math.max(1, Math.round(2.2 - state.stats.pit / 60)), 1, 20);
    c.tyreLife = 98;
    c.tyreLabel = c.tyreLabel === "軟胎" ? "中胎" : "硬胎";
    c.log.push({ time: `L${Math.max(1, c.lap)}`, text: `進站完成，耗時 ${(2.2 - state.stats.pit / 100 + randomBetween(.05, .32)).toFixed(2)} 秒，換上${c.tyreLabel}。` });
  } else {
    const wear = action === "push" ? randomBetween(13, 20) : action === "save" ? randomBetween(5, 9) : randomBetween(8, 14);
    c.tyreLife = clamp(c.tyreLife - wear, 0, 100);
    c.log.push({ time: `L${Math.max(1, c.lap)}`, text: action === "push" ? `車手進攻成功，爭取到賽道位置，輪胎磨損 +${Math.round(wear)}%。` : action === "save" ? `車手保護輪胎，等待比賽後段的機會。` : `車手保持節奏，與前車差距變為 ${Math.max(.2, c.gap + randomBetween(-.4, .5)).toFixed(1)} 秒。` });
  }
  c.gap = clamp(c.gap + randomBetween(-.4, .42) + (action === "push" ? -.25 : action === "save" ? .18 : 0), .2, 6.5);
  c.reliability = clamp(c.reliability - (action === "push" ? randomBetween(2, 4.5) : randomBetween(.2, 1.5)), 0, 100);
  const failureChance = Math.max(.004, (100 - c.reliability) / 1800 + riskModifier + (c.tyreLife < 18 ? .018 : 0));
  if (Math.random() < failureChance) {
    c.position = 21;
    c.log.push({ time: `L${Math.max(1, c.lap)}`, text: "工程師：紅旗警報，車輛失去動力，這場比賽無法繼續。" });
    c.stage = "postRace";
    finishRace(true);
    return;
  }
  c.phase += 1;
  c.lap = phase === 0 ? Math.round(race.laps * .2) : phase === 1 ? Math.round(race.laps * .5) : phase === 2 ? Math.round(race.laps * .8) : race.laps;
  if (c.phase >= 4) {
    c.stage = "postRace";
    finishRace(false);
  } else {
    render();
    showToast(`指令已執行：${action === "push" ? "進攻" : action === "pit" ? "進站" : action === "save" ? "保護輪胎" : "標準節奏"} · ERS ${ersMode}`);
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
  $("#mobile-menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $$(".nav-item").forEach((item) => item.addEventListener("click", () => { state.screen = item.dataset.screen; closeMobileMenu(); render(); }));
}

initStartScreen();
loadState();
if (state) { $("#start-screen").classList.add("hidden"); $("#game-shell").classList.remove("hidden"); bindGlobalEvents(); render(); } else { bindGlobalEvents(); }
