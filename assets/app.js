const PASSWORD = "leetx";
const STORAGE_KEY = "leetx.sales.training.github.project.v1";

const STUDENTS = [
  { id: "luyi", name: "陆毅", aliases: ["陆毅", "luyi"], stage: "融入认知期", direction: "销售校招生" },
  { id: "hecheng", name: "何程", aliases: ["何程", "hecheng"], stage: "融入认知期", direction: "销售校招生" },
  { id: "xuqiang", name: "徐强", aliases: ["徐强", "xuqiang"], stage: "融入认知期", direction: "销售校招生" },
  { id: "fanzenglong", name: "范增龙", aliases: ["范增龙", "fanzenglong"], stage: "融入认知期", direction: "销售校招生" },
  { id: "yewenjun", name: "叶文俊", aliases: ["叶文俊", "yewenjun"], stage: "融入认知期", direction: "销售校招生" },
  { id: "chihongrui", name: "迟宏瑞", aliases: ["迟宏瑞", "chihongrui"], stage: "融入认知期", direction: "销售校招生" },
  { id: "liyuyang", name: "李豫扬", aliases: ["李豫扬", "liyuyang"], stage: "融入认知期", direction: "销售校招生" },
];

const PERIODS = ["第1阶段：融入认知期", "第2阶段：跟岗学习期", "第3阶段：能力提升期", "第4阶段：综合检验期", "长期任务"];

const STATUS = {
  "not-started": { label: "未开始", className: "status-not-started" },
  doing: { label: "进行中", className: "status-doing" },
  waiting: { label: "待管理员确认", className: "status-waiting" },
  done: { label: "已完成", className: "status-done" },
  blocked: { label: "有卡点", className: "status-blocked" },
};

const LANES = {
  control: { label: "总控评价", color: "#7a5bd1", soft: "#f1edff", text: "#5839b8" },
  industry: { label: "行业线", color: "#2e7bbb", soft: "#eaf3fb", text: "#245f94" },
  customer: { label: "客户线", color: "#208b62", soft: "#eaf8f1", text: "#176844" },
  project: { label: "项目线", color: "#c47a1a", soft: "#fff5e5", text: "#935c13" },
  knowledge: { label: "知识沉淀", color: "#c64b5a", soft: "#fdecef", text: "#9f3342" },
  core: { label: "培养路径", color: "#13a6a6", soft: "#e8f7f7", text: "#087f83" },
};

const SHEETS = [
  ["00_任务总览", "control"],
  ["01_月度任务看板", "control"],
  ["02_ToB专项任务表", "control"],
  ["03_季度评分表", "control"],
  ["04_年度答辩评分表", "control"],
  ["05_专项检查清单", "control"],
  ["06_案例库清单", "knowledge"],
  ["07_行业增强任务表", "control"],
  ["T01_行业动态月报", "industry"],
  ["T02_行业分析报告", "industry"],
  ["T03_行业客户地图", "industry"],
  ["T04_工艺产线分析", "industry"],
  ["T05_KA客户画像卡", "customer"],
  ["T06_客户业务链图+关键人清单", "customer"],
  ["T07_客户经营简报", "customer"],
  ["T08_拜访接待规范流程", "customer"],
  ["T09_拜访接待纪要", "customer"],
  ["T10_需求痛点清单", "customer"],
  ["T11_方案表达脚手架", "customer"],
  ["T12_项目推进总表", "project"],
  ["T13_商务投标检查+报价单参考", "project"],
  ["T14_竞争分析卡", "project"],
  ["T15_项目竞对分析", "project"],
  ["T16_案例复盘库", "knowledge"],
  ["T17_阶段判断记录", "project"],
  ["T18_输单分析表", "project"],
  ["T19_客户接触台账+接触计划表", "customer"],
  ["T20_卡点分析表", "project"],
  ["T21_项目复盘会纪要", "project"],
  ["T22_年度ToB成长报告框架", "control"],
  ["T23_导师月度检查表", "control"],
];

const DEFAULT_TASKS = [
  {
    id: "task-t01-monthly",
    title: "行业动态月报更新",
    period: "长期任务",
    type: "long",
    lane: "industry",
    sheet: "T01_行业动态月报",
    dueDate: "",
    templateUrl: "",
    description: "每周关注行业动态，每月形成一份可转化为客户名单、项目窗口和销售下一步的月报。",
    assignees: STUDENTS.map((student) => student.id),
    createdAt: "2026-06-30",
  },
  {
    id: "task-t05-ka-profile",
    title: "重点KA客户画像卡",
    period: "第1阶段：融入认知期",
    type: "stage",
    lane: "customer",
    sheet: "T05_KA客户画像卡",
    dueDate: "",
    templateUrl: "",
    description: "每人选择1家重点客户，补充业务、组织、痛点、竞争和机会判断。",
    assignees: STUDENTS.map((student) => student.id),
    createdAt: "2026-06-30",
  },
  {
    id: "task-t12-weekly",
    title: "项目推进总表每周更新",
    period: "长期任务",
    type: "long",
    lane: "project",
    sheet: "T12_项目推进总表",
    dueDate: "",
    templateUrl: "",
    description: "每周更新项目阶段、客户事实、下一步动作、责任人和卡点。",
    assignees: STUDENTS.map((student) => student.id),
    createdAt: "2026-06-30",
  },
  {
    id: "task-t23-monthly-check",
    title: "导师月度检查材料准备",
    period: "第1阶段：融入认知期",
    type: "stage",
    lane: "control",
    sheet: "T23_导师月度检查表",
    dueDate: "",
    templateUrl: "",
    description: "月末提交本月输出物、卡点说明和下月纠偏计划，供管理员检查。",
    assignees: STUDENTS.map((student) => student.id),
    createdAt: "2026-06-30",
  },
];

const DEFAULT_UPDATES = {};
STUDENTS.forEach((student, index) => {
  DEFAULT_TASKS.forEach((task, taskIndex) => {
    DEFAULT_UPDATES[`${student.id}:${task.id}`] = {
      status: taskIndex === 0 && index < 3 ? "done" : taskIndex === 1 && index === 2 ? "blocked" : "doing",
      progress: taskIndex === 0 && index < 3 ? 100 : taskIndex === 1 && index === 2 ? 35 : 45 + (index % 3) * 10,
      note: taskIndex === 1 && index === 2 ? "客户画像缺关键人证据，需要补充来源。" : "已开始推进，等待补充证据和模板链接。",
      updatedAt: "2026-06-30",
      history: [],
    };
  });
});

const MAP_NODES = [
  { id:"core", lane:"core", x:650, y:500, w:300, h:90, title:"我的年度培养路径", note:"31个Sheet怎么串起来", role:"学生知道当前任务在哪条主线、上游来自哪里、下游交给谁。", output:"个人培养路径导航。", next:"从月度任务看板进入，按主线完成输出物。" },
  { id:"controlTitle", lane:"control", type:"zone", x:460, y:44, w:680, h:62, title:"一、总控与评价闭环", note:"任务分发、专项训练、检查评分、年度答辩", role:"全年任务安排、检查和评分入口。", output:"月度检查、季度评分、年度答辩材料。", next:"所有任务都回到这里验收。" },
  { id:"s00", lane:"control", x:110, y:150, w:170, h:62, title:"00_任务总览", note:"年度培养总目录", role:"全年任务总目录。", output:"年度任务清单。", next:"拆到01月度任务看板。" },
  { id:"s01", lane:"control", x:310, y:150, w:180, h:62, title:"01_月度任务看板", note:"按月份分发任务", role:"学生每月看这里确认要做什么。", output:"月度任务清单。", next:"对应到具体T表输出物。" },
  { id:"s02", lane:"control", x:520, y:150, w:180, h:62, title:"02_ToB专项任务表", note:"专项能力训练", role:"定义ToB能力训练要求。", output:"专项训练任务。", next:"落到客户、方案、项目模板。" },
  { id:"s07", lane:"control", x:730, y:150, w:190, h:62, title:"07_行业增强任务表", note:"重点行业专项训练", role:"指定重点行业训练方向。", output:"行业专项任务。", next:"调用T01-T04。" },
  { id:"s05", lane:"control", x:110, y:245, w:180, h:62, title:"05_专项检查清单", note:"标准-证据-整改", role:"告诉学生怎样算合格。", output:"检查与整改记录。", next:"给月检使用。" },
  { id:"t23", lane:"control", x:320, y:245, w:190, h:62, title:"T23_导师月度检查表", note:"导师月度验收", role:"管理员每月检查输出物并给反馈。", output:"月度检查结果。", next:"进入季度评分。" },
  { id:"s03", lane:"control", x:540, y:245, w:170, h:62, title:"03_季度评分表", note:"OKR+KPIV", role:"季度看结果和过程。", output:"季度评分。", next:"为年度答辩积累证据。" },
  { id:"s04", lane:"control", x:740, y:245, w:190, h:62, title:"04_年度答辩评分表", note:"年度答辩", role:"年底验收培养结果。", output:"答辩评分。", next:"结合T22成长报告。" },
  { id:"t22", lane:"control", x:960, y:245, w:230, h:62, title:"T22_年度ToB成长报告框架", note:"个人年度复盘", role:"把一年成果写成成长报告。", output:"成长报告/答辩PPT。", next:"支撑年度答辩。" },
  { id:"industryTitle", lane:"industry", type:"zone", x:70, y:365, w:300, h:64, title:"二、行业认知主线", note:"动态、分析、客户地图、工艺产线", role:"先看懂行业，再去看客户。", output:"行业输入。", next:"进入客户画像。" },
  { id:"t01", lane:"industry", x:80, y:465, w:210, h:62, title:"T01_行业动态月报", note:"变化 → 机会信号", role:"把行业新闻翻译成客户机会。", output:"行业动态月报。", next:"进入T02。" },
  { id:"t02", lane:"industry", x:80, y:555, w:210, h:62, title:"T02_行业分析报告", note:"市场-产业链-机会", role:"建立行业结构理解。", output:"行业分析报告。", next:"进入客户地图和画像。" },
  { id:"t03", lane:"industry", x:80, y:645, w:210, h:62, title:"T03_行业客户地图", note:"客户池+窗口+动作", role:"找出目标客户和项目窗口。", output:"行业客户地图。", next:"进入客户经营。" },
  { id:"t04", lane:"industry", x:80, y:735, w:210, h:62, title:"T04_工艺产线分析", note:"工序 → 拧紧/送钉点", role:"把行业分析落到工艺场景。", output:"工艺产线分析。", next:"支撑拜访和方案。" },
  { id:"customerTitle", lane:"customer", type:"zone", x:1060, y:365, w:430, h:64, title:"三、客户经营主线", note:"画像、业务链、拜访、需求、方案、接触计划", role:"把行业输入变成客户动作。", output:"客户经营资料包。", next:"进入项目推进。" },
  { id:"t05", lane:"customer", x:1030, y:465, w:210, h:62, title:"T05_KA客户画像卡", note:"单客户全景入口", role:"把一个客户看清楚。", output:"KA客户画像卡。", next:"拆成业务链和拜访计划。" },
  { id:"t06", lane:"customer", x:1280, y:465, w:250, h:62, title:"T06_客户业务链图+关键人清单", note:"组织/角色/关系", role:"识别谁影响项目。", output:"关键人清单和业务链图。", next:"支撑客户经营简报。" },
  { id:"t07c", lane:"customer", x:1030, y:555, w:210, h:62, title:"T07_客户经营简报", note:"季度/半年度经营判断", role:"定期更新客户经营判断。", output:"客户经营简报。", next:"形成接触计划。" },
  { id:"t19", lane:"customer", x:1280, y:555, w:250, h:62, title:"T19_客户接触台账+接触计划表", note:"历史接触+年度计划", role:"记录见了谁、聊了什么、下一步做什么。", output:"接触台账和计划。", next:"推动项目。" },
  { id:"t08", lane:"customer", x:1030, y:665, w:210, h:62, title:"T08_拜访接待规范流程", note:"事前-过程-会后", role:"让拜访不跑偏。", output:"拜访接待SOP。", next:"形成T09纪要。" },
  { id:"t09", lane:"customer", x:1030, y:755, w:210, h:62, title:"T09_拜访接待纪要", note:"事实-需求-判断-行动", role:"把客户交流写清楚。", output:"拜访/接待纪要。", next:"抽取需求痛点。" },
  { id:"t10", lane:"customer", x:1280, y:665, w:210, h:62, title:"T10_需求痛点清单", note:"SPIN痛点翻译", role:"把客户说的话翻译成痛点。", output:"需求痛点清单。", next:"形成方案表达。" },
  { id:"t11", lane:"customer", x:1280, y:755, w:210, h:62, title:"T11_方案表达脚手架", note:"FAB+MEDDIC方案表达", role:"把痛点转成方案价值。", output:"方案表达脚手架。", next:"进入项目推进。" },
  { id:"projectTitle", lane:"project", type:"zone", x:560, y:840, w:560, h:62, title:"四、项目推进主线", note:"CRM阶段、报价投标、竞争、卡点、输赢复盘", role:"把客户经营推进到真实项目。", output:"项目推进资料包。", next:"输赢都要复盘。" },
  { id:"t12", lane:"project", x:500, y:935, w:200, h:62, title:"T12_项目推进总表", note:"CRM阶段主表", role:"每周维护项目阶段和下一步。", output:"项目推进总表。", next:"带动阶段判断、投标、竞争和卡点。" },
  { id:"t17", lane:"project", x:260, y:935, w:200, h:62, title:"T17_阶段判断记录", note:"MEDDPICC阶段证据", role:"判断项目阶段有没有事实依据。", output:"阶段判断记录。", next:"反哺T12。" },
  { id:"t13", lane:"project", x:740, y:935, w:240, h:62, title:"T13_商务投标检查+报价单参考", note:"投标/报价/条款", role:"投标和报价时避免漏项。", output:"商务投标检查表。", next:"支撑报价投标。" },
  { id:"t14", lane:"project", x:1020, y:935, w:200, h:62, title:"T14_竞争分析卡", note:"项目级竞争事实", role:"记录竞品事实和判断。", output:"竞争分析卡。", next:"进入T15。" },
  { id:"t15", lane:"project", x:1260, y:935, w:210, h:62, title:"T15_项目竞对分析", note:"定点前/报价/失单后", role:"形成竞争策略。", output:"项目竞对分析。", next:"输赢经验回流。" },
  { id:"t20", lane:"project", x:500, y:1025, w:200, h:62, title:"T20_卡点分析表", note:"现象-根因-突破动作", role:"项目卡住时用。", output:"卡点分析表。", next:"推动资源协调。" },
  { id:"t18", lane:"project", x:740, y:1025, w:200, h:62, title:"T18_输单分析表", note:"直接原因/根因/可控性", role:"未赢项目也要学到东西。", output:"输单分析表。", next:"进入项目复盘。" },
  { id:"t21", lane:"project", x:1020, y:1025, w:210, h:62, title:"T21_项目复盘会纪要", note:"5 Why复盘", role:"复盘项目得失和改进行动。", output:"项目复盘会纪要。", next:"沉淀成案例。" },
  { id:"knowledgeTitle", lane:"knowledge", type:"zone", x:65, y:860, w:340, h:62, title:"五、知识沉淀与复用", note:"案例库、案例复盘、输赢与项目复盘回流", role:"把经验变成可复用资产。", output:"案例库和复盘库。", next:"反哺评分和答辩。" },
  { id:"s06", lane:"knowledge", x:75, y:955, w:180, h:62, title:"06_案例库清单", note:"统一案例资产目录", role:"统一管理案例资产。", output:"案例库清单。", next:"承接T16。" },
  { id:"t16", lane:"knowledge", x:285, y:955, w:210, h:62, title:"T16_案例复盘库", note:"背景-问题-方案-机制-结果", role:"把案例写成能复用、能答辩的素材。", output:"案例复盘库。", next:"反哺季度评分、年度答辩。" },
];

const MAP_EDGES = [
  ["controlTitle","s00",""],["s00","s01",""],["s01","s02","训练"],["s01","s07","行业"],["s01","s05","检查"],["s05","t23","月检"],["t23","s03","评分"],["s03","s04","答辩"],["s04","t22","成长报告"],["s07","t01","行业任务","industry"],["s02","t05","ToB能力","customer"],["t22","core","年度复盘","control",true],
  ["industryTitle","t01",""],["t01","t02",""],["t02","t03",""],["t03","t04",""],["t04","t05","工艺到客户","customer"],
  ["customerTitle","t05",""],["t05","t06","组织"],["t05","t07c","经营"],["t07c","t19","计划"],["t05","t08","拜访"],["t08","t09",""],["t09","t10","痛点"],["t10","t11","方案"],["t11","t12","进项目","project"],["t19","t12","接触推动","project"],
  ["projectTitle","t12",""],["t17","t12","证据"],["t12","t13","投标"],["t12","t14","竞争"],["t14","t15","竞对"],["t12","t20","卡点"],["t13","t18","输赢"],["t18","t21","复盘"],["t18","t16","输单回流","knowledge"],["t21","t16","案例化","knowledge"],
  ["knowledgeTitle","s06",""],["s06","t16","沉淀"],["t09","t16","素材","knowledge",true],["t16","s03","评分证据","control",true],["t16","s04","答辩证据","control",true],["t16","t22","成长报告引用","control",true],
].map((edge, index) => ({ id:`e${index}`, from:edge[0], to:edge[1], label:edge[2], lane:edge[3] || mapNode(edge[0]).lane, back:Boolean(edge[4]) }));

let state = loadState();
let currentUser = null;
let currentView = "student";
let currentPeriod = PERIODS[0];
let selectedTaskId = null;
let selectedTaskFilter = "all";
let selectedSheetId = "core";
let selectedLane = "all";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const saved = JSON.parse(raw);
      return normalizeState(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
  return normalizeState({ tasks: DEFAULT_TASKS, updates: DEFAULT_UPDATES });
}

function normalizeState(input) {
  return {
    students: STUDENTS,
    tasks: Array.isArray(input.tasks) ? input.tasks : DEFAULT_TASKS,
    updates: input.updates && typeof input.updates === "object" ? input.updates : {},
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state, null, 2));
}

function findUser(account) {
  const normalized = account.trim().toLowerCase();
  if (normalized === "admin" || account.trim() === "管理员") return { id: "admin", name: "管理员", role: "admin" };
  const student = STUDENTS.find((item) => item.aliases.some((alias) => alias.toLowerCase() === normalized || alias === account.trim()));
  return student ? { ...student, role: "student" } : null;
}

function login(account, password) {
  const user = findUser(account);
  if (!user || password !== PASSWORD) {
    alert("账号或密码不正确。密码统一为 leetx。");
    return;
  }
  currentUser = user;
  currentPeriod = user.role === "student" ? user.stage : PERIODS[0];
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  document.querySelectorAll(".admin-only").forEach((el) => el.classList.toggle("hidden", user.role !== "admin"));
  if (user.role === "admin") currentView = "admin";
  renderAll();
}

function assignedTasks(studentId) {
  return state.tasks.filter((task) => task.assignees.includes(studentId));
}

function visibleTasks() {
  const base = currentUser.role === "admin" ? state.tasks : assignedTasks(currentUser.id);
  return base.filter((task) => {
    if (currentPeriod !== "全部阶段" && task.period !== currentPeriod && task.type !== "long") return false;
    if (selectedTaskFilter === "all") return true;
    if (selectedTaskFilter === "risk") {
      return currentUser.role === "admin"
        ? task.assignees.some((studentId) => getUpdate(studentId, task.id).status === "blocked")
        : getUpdate(currentUser.id, task.id).status === "blocked";
    }
    return task.type === selectedTaskFilter;
  });
}

function updateKey(studentId, taskId) {
  return `${studentId}:${taskId}`;
}

function getUpdate(studentId, taskId) {
  const key = updateKey(studentId, taskId);
  if (!state.updates[key]) {
    state.updates[key] = { status: "not-started", progress: 0, note: "", updatedAt: "", history: [] };
  }
  return state.updates[key];
}

function taskStats(studentId) {
  const tasks = assignedTasks(studentId);
  const stats = { total: tasks.length, done: 0, doing: 0, waiting: 0, blocked: 0, notStarted: 0 };
  tasks.forEach((task) => {
    const status = getUpdate(studentId, task.id).status;
    if (status === "done") stats.done += 1;
    else if (status === "doing") stats.doing += 1;
    else if (status === "waiting") stats.waiting += 1;
    else if (status === "blocked") stats.blocked += 1;
    else stats.notStarted += 1;
  });
  return stats;
}

function completionRate(studentId) {
  const stats = taskStats(studentId);
  return stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
}

function latestUpdate(studentId) {
  const dates = assignedTasks(studentId).map((task) => getUpdate(studentId, task.id).updatedAt).filter(Boolean).sort();
  return dates.pop() || "-";
}

function renderAll() {
  renderHeader();
  renderPeriods();
  renderHero();
  renderTabs();
  renderStudentTasks();
  renderUpdatePanel();
  renderMap();
  renderSheetPanel();
  renderAdmin();
  renderCompare();
  renderPublishForm();
  switchView(currentView);
}

function renderHeader() {
  document.getElementById("userPill").textContent = currentUser.role === "admin" ? "管理员 · admin" : `${currentUser.name} · ${currentUser.id}`;
}

function renderPeriods() {
  const select = document.getElementById("periodSelect");
  const options = ["全部阶段", ...PERIODS];
  select.innerHTML = options.map((period) => `<option value="${period}" ${period === currentPeriod ? "selected" : ""}>${period}</option>`).join("");
}

function renderHero() {
  const isAdmin = currentUser.role === "admin";
  const stats = isAdmin ? aggregateStats() : taskStats(currentUser.id);
  const pct = isAdmin ? aggregateCompletion() : completionRate(currentUser.id);
  document.getElementById("roleTag").textContent = isAdmin ? "管理员端" : "学生端";
  document.getElementById("welcomeTitle").textContent = isAdmin ? "查看7名销售的培养状态" : `${currentUser.name}，更新你的本周任务状态`;
  document.getElementById("welcomeText").textContent = isAdmin
    ? "你可以给指定销售发布任务、查看整体进度，并拉取两个人做完成情况对比。"
    : "重点更新：完成了什么、证据在哪里、卡点是什么、下一步需要什么支持。";

  const quickCards = isAdmin
    ? [
        ["发布任务", "给一个人、多人或全部销售指派任务"],
        ["查看风险", "优先看有卡点和长期未更新的人"],
        ["拉取对比", "选两个人比较进度、状态和卡点"],
        ["导入导出", "用JSON临时同步数据"],
      ]
    : [
        ["本阶段任务", "先完成当前阶段管理员发布的任务"],
        ["长期任务", "行业月报、项目推进总表需要持续更新"],
        ["模板链接", "任务里可跳转钉钉文档模板"],
        ["每周更新", "至少每周写一次状态和卡点"],
      ];
  document.getElementById("quickCards").innerHTML = quickCards.map(([title, text]) => `<div class="quick-card"><strong>${title}</strong><span>${text}</span></div>`).join("");
  document.getElementById("progressTitle").textContent = isAdmin ? "整体完成率" : "我的完成进度";
  document.getElementById("progressSubtitle").textContent = isAdmin ? "按全部已发布任务统计" : "按我被指派的任务统计";
  document.getElementById("progressRing").style.setProperty("--pct", `${pct * 3.6}deg`);
  document.getElementById("progressPercent").textContent = `${pct}%`;
  document.getElementById("metricRow").innerHTML = [
    ["已完成", stats.done],
    ["进行中", stats.doing],
    ["待确认", stats.waiting],
    ["有卡点", stats.blocked],
  ].map(([label, value]) => `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`).join("");
}

function aggregateStats() {
  return STUDENTS.reduce((sum, student) => {
    const stats = taskStats(student.id);
    sum.total += stats.total;
    sum.done += stats.done;
    sum.doing += stats.doing;
    sum.waiting += stats.waiting;
    sum.blocked += stats.blocked;
    return sum;
  }, { total: 0, done: 0, doing: 0, waiting: 0, blocked: 0 });
}

function aggregateCompletion() {
  const stats = aggregateStats();
  return stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
}

function renderTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.view === currentView));
}

function switchView(view) {
  currentView = view;
  document.querySelectorAll(".view").forEach((el) => el.classList.add("hidden"));
  document.getElementById(`${view}View`).classList.remove("hidden");
  renderTabs();
}

function renderStudentTasks() {
  const tasks = visibleTasks();
  const title = currentUser.role === "admin" ? "全部已发布任务" : "我的任务";
  document.getElementById("studentTaskTitle").textContent = title;
  if (!selectedTaskId || !tasks.some((task) => task.id === selectedTaskId)) {
    selectedTaskId = tasks[0]?.id || null;
  }
  document.getElementById("taskList").innerHTML = tasks.length ? tasks.map((task) => taskCard(task)).join("") : `<div class="empty-state">当前筛选下没有任务。</div>`;
  document.querySelectorAll(".task-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedTaskId = card.dataset.taskId;
      renderStudentTasks();
      renderUpdatePanel();
    });
  });
}

function taskCard(task) {
  const lane = LANES[task.lane];
  const status = currentUser.role === "admin" ? aggregateTaskStatus(task) : getUpdate(currentUser.id, task.id).status;
  const statusInfo = currentUser.role === "admin" ? { label: status, className: "status-waiting" } : STATUS[status];
  return `
    <article class="task-card ${selectedTaskId === task.id ? "selected" : ""}" data-task-id="${task.id}" style="border-left-color:${lane.color}">
      <div>
        <h3>${escapeHtml(task.title)}</h3>
        <div class="task-meta">
          <span class="tag" style="background:${lane.soft};color:${lane.text}">${lane.label}</span>
          <span class="tag">${escapeHtml(task.sheet)}</span>
          <span class="tag">${typeLabel(task.type)}</span>
          <span class="tag">${task.dueDate ? `截止 ${task.dueDate}` : "无固定截止"}</span>
        </div>
      </div>
      <span class="status-pill ${statusInfo.className}">${statusInfo.label}</span>
    </article>
  `;
}

function aggregateTaskStatus(task) {
  const counts = task.assignees.reduce((sum, studentId) => {
    const status = getUpdate(studentId, task.id).status;
    sum[status] = (sum[status] || 0) + 1;
    return sum;
  }, {});
  return `完成${counts.done || 0}/${task.assignees.length}`;
}

function typeLabel(type) {
  return type === "new" ? "新任务" : type === "long" ? "长期任务" : "阶段任务";
}

function renderUpdatePanel() {
  const task = state.tasks.find((item) => item.id === selectedTaskId);
  const panel = document.getElementById("updatePanel");
  if (!task) {
    panel.innerHTML = `<h2>选择一个任务</h2><p class="muted">点击左侧任务后，这里会显示更新入口。</p>`;
    return;
  }
  const lane = LANES[task.lane];
  const update = currentUser.role === "student" ? getUpdate(currentUser.id, task.id) : null;
  panel.innerHTML = `
    <h2>${escapeHtml(task.title)}</h2>
    <p class="muted">${escapeHtml(task.sheet)} · ${typeLabel(task.type)} · ${task.period}</p>
    <div class="detail-box">
      <strong>任务说明：</strong>${escapeHtml(task.description || "管理员暂未填写说明。")}<br>
      <strong>截止日期：</strong>${task.dueDate || "无固定截止"}<br>
      <strong>指派对象：</strong>${task.assignees.map((id) => studentName(id)).join("、")}
      ${task.templateUrl ? `<br><a class="template-link" href="${escapeAttribute(task.templateUrl)}" target="_blank" rel="noreferrer">打开钉钉文档模板</a>` : ""}
    </div>
    ${currentUser.role === "student" ? updateForm(task, update) : adminTaskPreview(task)}
  `;
  const form = document.getElementById("statusForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const next = {
        status: document.getElementById("statusInput").value,
        progress: Number(document.getElementById("progressInput").value || 0),
        note: document.getElementById("noteInput").value.trim(),
        updatedAt: today(),
        history: [
          ...(update.history || []),
          { status: update.status, progress: update.progress, note: update.note, updatedAt: update.updatedAt },
        ].filter((item) => item.updatedAt),
      };
      state.updates[updateKey(currentUser.id, task.id)] = next;
      saveState();
      renderAll();
      alert("已保存本次状态。");
    });
  }
}

function updateForm(task, update) {
  return `
    <form id="statusForm">
      <label>
        当前状态
        <select id="statusInput">
          ${Object.entries(STATUS).map(([value, info]) => `<option value="${value}" ${update.status === value ? "selected" : ""}>${info.label}</option>`).join("")}
        </select>
      </label>
      <label>
        完成进度：<span id="progressValue">${update.progress || 0}%</span>
        <input id="progressInput" type="range" min="0" max="100" step="5" value="${update.progress || 0}" oninput="document.getElementById('progressValue').textContent=this.value + '%'">
      </label>
      <label>
        每日/每周状态更新
        <textarea id="noteInput" placeholder="写清：完成了什么、证据在哪里、卡点是什么、下一步需要什么支持。">${escapeHtml(update.note || "")}</textarea>
      </label>
      <div class="detail-box">最近更新：${update.updatedAt || "尚未更新"}</div>
      <button class="primary-btn" type="submit">保存状态</button>
    </form>
  `;
}

function adminTaskPreview(task) {
  return `
    <div class="detail-box">
      <strong>管理员查看：</strong>这项任务已发布给 ${task.assignees.length} 人。可在“管理员总览”看整体，在“进度对比”拉取两个人对比。
    </div>
  `;
}

function renderAdmin() {
  if (!currentUser || currentUser.role !== "admin") return;
  const aggregate = aggregateStats();
  document.getElementById("adminCards").innerHTML = [
    ["销售人数", STUDENTS.length, "7名销售账号已配置"],
    ["已发布任务", state.tasks.length, "含阶段任务、长期任务、新任务"],
    ["待确认", aggregate.waiting, "需要管理员处理的状态"],
    ["有卡点", aggregate.blocked, "需要优先跟进"],
  ].map(([title, value, text]) => `<div class="admin-card"><h3>${title}</h3><strong>${value}</strong><span class="tag">${text}</span></div>`).join("");

  document.getElementById("adminTable").innerHTML = STUDENTS.map((student) => {
    const stats = taskStats(student.id);
    const blocker = assignedTasks(student.id)
      .filter((task) => getUpdate(student.id, task.id).status === "blocked")
      .map((task) => `${task.title}：${getUpdate(student.id, task.id).note || "有卡点"}`)
      .join("；") || "暂无";
    return `
      <tr>
        <td>${student.name}</td>
        <td>${student.id}</td>
        <td>${student.stage}</td>
        <td>${stats.done}</td>
        <td>${stats.doing}</td>
        <td>${stats.waiting}</td>
        <td>${stats.blocked}</td>
        <td>${latestUpdate(student.id)}</td>
        <td>${escapeHtml(blocker)}</td>
      </tr>
    `;
  }).join("");
}

function renderCompare() {
  if (!currentUser || currentUser.role !== "admin") return;
  const aSelect = document.getElementById("compareA");
  const bSelect = document.getElementById("compareB");
  if (!aSelect.value) aSelect.value = STUDENTS[0].id;
  if (!bSelect.value) bSelect.value = STUDENTS[1].id;
  const options = STUDENTS.map((student) => `<option value="${student.id}">${student.name}</option>`).join("");
  aSelect.innerHTML = options;
  bSelect.innerHTML = options;
  if (!aSelect.value) aSelect.value = STUDENTS[0].id;
  if (!bSelect.value || bSelect.value === aSelect.value) bSelect.value = STUDENTS[1].id;
  renderCompareContent();
}

function renderCompareContent() {
  const aId = document.getElementById("compareA").value || STUDENTS[0].id;
  const bId = document.getElementById("compareB").value || STUDENTS[1].id;
  const a = STUDENTS.find((student) => student.id === aId) || STUDENTS[0];
  const b = STUDENTS.find((student) => student.id === bId) || STUDENTS[1];
  const aStats = taskStats(a.id);
  const bStats = taskStats(b.id);
  document.getElementById("compareAHead").textContent = a.name;
  document.getElementById("compareBHead").textContent = b.name;
  document.getElementById("compareGrid").innerHTML = [
    [`${a.name}完成率`, `${completionRate(a.id)}%`, `已完成 ${aStats.done}/${aStats.total}`],
    [`${b.name}完成率`, `${completionRate(b.id)}%`, `已完成 ${bStats.done}/${bStats.total}`],
    [`${a.name}卡点`, aStats.blocked, `最近更新 ${latestUpdate(a.id)}`],
    [`${b.name}卡点`, bStats.blocked, `最近更新 ${latestUpdate(b.id)}`],
  ].map(([title, value, text]) => `<div class="compare-card"><h3>${title}</h3><strong>${value}</strong><span class="tag">${text}</span></div>`).join("");

  const taskIds = new Set([...assignedTasks(a.id), ...assignedTasks(b.id)].map((task) => task.id));
  document.getElementById("compareTable").innerHTML = [...taskIds].map((taskId) => {
    const task = state.tasks.find((item) => item.id === taskId);
    const aUpdate = getUpdate(a.id, taskId);
    const bUpdate = getUpdate(b.id, taskId);
    return `
      <tr>
        <td>${escapeHtml(task.title)}</td>
        <td>${statusCell(aUpdate)}</td>
        <td>${statusCell(bUpdate)}</td>
        <td>${escapeHtml(task.sheet)}</td>
        <td>${typeLabel(task.type)}</td>
      </tr>
    `;
  }).join("");
}

function statusCell(update) {
  const info = STATUS[update.status] || STATUS["not-started"];
  return `<span class="status-pill ${info.className}">${info.label}</span><br><span class="muted">${update.progress || 0}% · ${update.updatedAt || "未更新"}</span><br>${escapeHtml(update.note || "")}`;
}

function renderPublishForm() {
  if (!currentUser || currentUser.role !== "admin") return;
  document.getElementById("taskPeriodInput").innerHTML = PERIODS.map((period) => `<option value="${period}">${period}</option>`).join("");
  document.getElementById("taskSheetInput").innerHTML = SHEETS.map(([sheet]) => `<option value="${sheet}">${sheet}</option>`).join("");
  document.getElementById("assigneeGrid").innerHTML = STUDENTS.map((student) => `
    <label class="check-tile">
      <input type="checkbox" name="assignee" value="${student.id}" checked>
      ${student.name}
    </label>
  `).join("");
}

function publishTask(event) {
  event.preventDefault();
  const sheet = document.getElementById("taskSheetInput").value;
  const lane = SHEETS.find(([name]) => name === sheet)?.[1] || "control";
  const assignees = [...document.querySelectorAll("input[name='assignee']:checked")].map((input) => input.value);
  if (!assignees.length) {
    alert("请至少选择一个指派对象。");
    return;
  }
  const task = {
    id: `task-${Date.now()}`,
    title: document.getElementById("taskTitleInput").value.trim(),
    period: document.getElementById("taskPeriodInput").value,
    type: document.getElementById("taskTypeInput").value,
    lane,
    sheet,
    dueDate: document.getElementById("taskDueInput").value,
    templateUrl: document.getElementById("taskTemplateUrlInput").value.trim(),
    description: document.getElementById("taskDescriptionInput").value.trim(),
    assignees,
    createdAt: today(),
  };
  state.tasks.unshift(task);
  assignees.forEach((studentId) => {
    state.updates[updateKey(studentId, task.id)] = { status: "not-started", progress: 0, note: "新任务待处理。", updatedAt: "", history: [] };
  });
  saveState();
  document.getElementById("publishForm").reset();
  renderAll();
  switchView("admin");
  alert("任务已发布。");
}

function studentName(id) {
  return STUDENTS.find((student) => student.id === id)?.name || id;
}

function mapNode(id) {
  return MAP_NODES.find((node) => node.id === id);
}

function nodeCenter(node) {
  return { x: node.x + node.w / 2, y: node.y + node.h / 2 };
}

function anchor(from, to) {
  const a = nodeCenter(from);
  const b = nodeCenter(to);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dx) >= Math.abs(dy)) return { x: dx >= 0 ? from.x + from.w : from.x, y: a.y };
  return { x: a.x, y: dy >= 0 ? from.y + from.h : from.y };
}

function edgePath(edge) {
  const from = mapNode(edge.from);
  const to = mapNode(edge.to);
  const start = anchor(from, to);
  const end = anchor(to, from);
  const midX = Math.round((start.x + end.x) / 2);
  const midY = Math.round((start.y + end.y) / 2);
  if (Math.abs(start.x - end.x) < 12 || Math.abs(start.y - end.y) < 12) return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  if (Math.abs(start.x - end.x) > Math.abs(start.y - end.y)) return `M ${start.x} ${start.y} L ${midX} ${start.y} L ${midX} ${end.y} L ${end.x} ${end.y}`;
  return `M ${start.x} ${start.y} L ${start.x} ${midY} L ${end.x} ${midY} L ${end.x} ${end.y}`;
}

function edgeLabelPosition(edge) {
  const a = nodeCenter(mapNode(edge.from));
  const b = nodeCenter(mapNode(edge.to));
  return { x: Math.round((a.x + b.x) / 2), y: Math.round((a.y + b.y) / 2) - 8 };
}

function renderMap() {
  const svg = document.getElementById("mapCanvas");
  const defs = Object.entries(LANES).map(([key, lane]) => `
    <marker id="arrow-${key}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="${lane.color}"></path>
    </marker>
  `).join("");
  const edges = MAP_EDGES.map((edge) => {
    const lane = LANES[edge.lane] || LANES.core;
    const pos = edgeLabelPosition(edge);
    return `
      <g class="map-edge-wrap" data-lane="${edge.lane}" data-from="${edge.from}" data-to="${edge.to}">
        <path class="map-edge ${edge.back ? "back" : ""}" d="${edgePath(edge)}" stroke="${lane.color}" marker-end="url(#arrow-${edge.lane})"></path>
        ${edge.label ? `<text class="edge-label" x="${pos.x}" y="${pos.y}" text-anchor="middle" fill="${lane.color}">${edge.label}</text>` : ""}
      </g>
    `;
  }).join("");
  const nodes = MAP_NODES.map((node) => {
    const lane = LANES[node.lane];
    const isZone = node.type === "zone" || node.id === "core";
    return `
      <g class="map-node ${selectedSheetId === node.id ? "selected" : ""}" data-id="${node.id}" data-lane="${node.lane}" tabindex="0">
        <rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" rx="${isZone ? 13 : 10}" fill="${lane.soft}" stroke="${lane.color}" stroke-width="${isZone ? 2.2 : 1.8}"></rect>
        <text x="${node.x + node.w / 2}" y="${node.y + node.h / 2 - 4}" text-anchor="middle" font-size="${isZone ? 17 : 14}" font-weight="850" fill="${lane.text}">${node.title}</text>
        <text x="${node.x + node.w / 2}" y="${node.y + node.h / 2 + 18}" text-anchor="middle" font-size="${isZone ? 13 : 12}" font-weight="650" fill="#4d5a6a">${node.note}</text>
      </g>
    `;
  }).join("");
  svg.innerHTML = `<defs>${defs}</defs>${edges}${nodes}`;
  document.querySelectorAll(".map-node").forEach((node) => {
    node.addEventListener("click", () => {
      selectedSheetId = node.dataset.id;
      renderMap();
      renderSheetPanel();
    });
  });
  applyMapFilter();
}

function renderSheetPanel() {
  const node = mapNode(selectedSheetId);
  const lane = LANES[node.lane];
  document.getElementById("sheetPanel").innerHTML = `
    <span class="tag" style="background:${lane.soft};color:${lane.text}">${lane.label}</span>
    <h2>${node.title}</h2>
    <p class="muted">${node.note}</p>
    <div class="detail-box"><strong>学生要理解：</strong>${node.role}</div>
    <div class="detail-box"><strong>要交出的东西：</strong>${node.output}</div>
    <div class="detail-box"><strong>下一步流向：</strong>${node.next}</div>
  `;
}

function applyMapFilter() {
  document.querySelectorAll(".map-node").forEach((element) => {
    const node = mapNode(element.dataset.id);
    const keep = selectedLane === "all" || node.lane === selectedLane || node.lane === "core" || node.type === "zone";
    element.classList.toggle("dimmed", !keep);
  });
  document.querySelectorAll(".map-edge-wrap").forEach((element) => {
    const edgeLane = element.dataset.lane;
    const from = mapNode(element.dataset.from);
    const to = mapNode(element.dataset.to);
    const keep = selectedLane === "all" || edgeLane === selectedLane || from.lane === selectedLane || to.lane === selectedLane || from.lane === "core" || to.lane === "core";
    element.classList.toggle("dimmed", !keep);
  });
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `leetx-training-data-${today()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = normalizeState(JSON.parse(reader.result));
      saveState();
      renderAll();
      alert("数据已导入。");
    } catch {
      alert("JSON格式不正确，无法导入。");
    }
  };
  reader.readAsText(file);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  login(document.getElementById("accountInput").value, document.getElementById("passwordInput").value);
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  currentUser = null;
  document.getElementById("app").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
});

document.getElementById("periodSelect").addEventListener("change", (event) => {
  currentPeriod = event.target.value;
  renderAll();
});

document.querySelectorAll(".tab-btn").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    selectedTaskFilter = button.dataset.taskFilter;
    document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.toggle("active", btn === button));
    renderStudentTasks();
    renderUpdatePanel();
  });
});

document.querySelectorAll(".lane-btn").forEach((button) => {
  button.addEventListener("click", () => {
    selectedLane = button.dataset.lane;
    document.querySelectorAll(".lane-btn").forEach((btn) => btn.classList.toggle("active", btn === button));
    applyMapFilter();
  });
});

document.getElementById("publishForm").addEventListener("submit", publishTask);
document.getElementById("publishShortcutBtn").addEventListener("click", () => switchView("publish"));
document.getElementById("selectAllStudentsBtn").addEventListener("click", () => {
  const boxes = [...document.querySelectorAll("input[name='assignee']")];
  const shouldCheck = boxes.some((box) => !box.checked);
  boxes.forEach((box) => { box.checked = shouldCheck; });
});
document.getElementById("exportDataBtn").addEventListener("click", exportData);
document.getElementById("importDataInput").addEventListener("change", (event) => {
  if (event.target.files[0]) importData(event.target.files[0]);
});
document.getElementById("compareA").addEventListener("change", renderCompareContent);
document.getElementById("compareB").addEventListener("change", renderCompareContent);
