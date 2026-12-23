const root = document.body.dataset.root || ".";
const themeKey = "yanbin-site-theme";

try {
  if (localStorage.getItem(themeKey) === "dark") document.documentElement.dataset.theme = "dark";
} catch (_) { /* Local file previews may not allow storage. */ }

function updateThemeLabel() {
  const dark = document.documentElement.dataset.theme === "dark";
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    button.title = dark ? "Switch to light mode" : "Switch to dark mode";
  });
}

document.querySelectorAll(".theme-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "dark";
    document.documentElement.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem(themeKey, dark ? "light" : "dark"); } catch (_) {}
    updateThemeLabel();
  });
});
updateThemeLabel();

document.querySelectorAll(".year").forEach((year) => { year.textContent = new Date().getFullYear(); });

function followProjectBookmark() {
  const card = document.getElementById(location.hash.slice(1));
  if (!card?.matches(".project-card")) return;
  const project = card.querySelector("a[href]");
  if (project) location.replace(project.href);
}
followProjectBookmark();
window.addEventListener("hashchange", followProjectBookmark);

const pages = [
  { title: "About Yanbin Wang", description: "Robotics at Chongqing University and Johns Hopkins University", keywords: "biography research interests contact email CQU JHU robot learning safety control human robot interaction", path: "/index.html" },
  { title: "Projects", description: "Research, competition and engineering projects", path: "/projects/index.html" },
  { title: "Cog-SF: Cognitive Safety Filter", description: "Racing copilot at Johns Hopkins · MuJoCo Warp and Assetto Corsa", keywords: "JHU Haimin Hu Alliance AI Lab LCSR Hamilton Jacobi reachability HCSF spoken cues human robot interaction safety critical control driving GPU simulation transfer observation adapter", path: "/projects/safe-rl.html" },
  { title: "Motion Imitation on the Unitree G1", description: "Humanoid motion tracking · Reinforcement learning and hardware deployment", keywords: "CQU Chongqing University Can Pu Chuanyu Yang GMR GVHMR BeyondMimic monocular video PPO RL simulation sim-to-real sim2real Isaac Lab MuJoCo SDK2 adaptive sampling reward Tai Chi Charleston", path: "/projects/humanoid.html" },
  { title: "VEX U Robotics: Localization and Control", description: "Competition · World Championship, EKF localization, PROS and LemLib", keywords: "CQU Chongqing University autonomous driving navigation extended Kalman filter tracking wheels IMU odometry CQU1 VEXU", path: "/competition/index.html" },
  { title: "SafePi: Runtime Safety Filtering for VLA Policies", description: "SO-101 manipulation · Grasp recovery and moving obstacles in MuJoCo", keywords: "vision language action π0.5 RGB-D simulation robot arm safety filter planning replanning gripper", path: "/projects/safepi.html" },
  { title: "Publications", description: "Cognitive Safety Filter · Manuscript submitted to RSS 2027", keywords: "Cog-SF paper research Haimin Hu Johns Hopkins JHU Robotics Science and Systems multimodal copilot for trustworthy human robot teaming at the limit", path: "/index.html#publications-title" },
  { title: "CV", description: "Curriculum vitae and PDF download", keywords: "resume education experience", path: "/cv/index.html" },
  { title: "Vision-Guided Sweeping Robot", description: "STM32 and Raspberry Pi 5 mobile robotics", keywords: "CQU LiDAR motion planning navigation PCB camera", path: "/projects/sweeper.html" },
  { title: "Self-Balancing Wheel-Legged Robot", description: "Dual STM32, FOC, IMU and feedback control", keywords: "wheel leg PID tilt balance fault tests", path: "/projects/balancing.html" },
  { title: "Mobile Manipulation with Vision-Guided Grasping", description: "Line following, camera-guided grasping and arm kinematics", keywords: "CQU STM32 robot arm video inverse kinematics block", path: "/projects/mobile-manipulation.html" },
  { title: "Teaching and mentoring", description: "Advanced Robotics and the VEX U team at Chongqing University", keywords: "CQU teaching assistant mentor", path: "/index.html#leadership" },
];

function searchTerms(text) {
  return text.normalize("NFKC").toLowerCase().replaceAll("π", "pi").match(/[\p{L}\p{N}]+/gu) || [];
}

const searchIndex = pages.map(page => {
  const text = [page.title, page.description, page.keywords].join(" ");
  // Match both “SO-101” and “SO101”, including nonbreaking hyphens.
  const compact = text.replace(/[-‐‑–]/g, "");
  return { page, tokens: [...new Set(searchTerms(text + " " + compact))] };
});

const dialog = document.createElement("dialog");
dialog.className = "search-dialog";
dialog.setAttribute("aria-label", "Search site");
dialog.innerHTML = '<input class="search-box" type="search" placeholder="Search pages and projects" aria-label="Search pages and projects"><div class="search-results"></div>';
document.body.append(dialog);

const input = dialog.querySelector(".search-box");
const results = dialog.querySelector(".search-results");
function renderSearch() {
  const terms = searchTerms(input.value);
  const matches = searchIndex.filter(({ tokens }) =>
    terms.every(term => tokens.some(token => token.startsWith(term)))
  );
  results.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = "No matches.";
    results.append(empty);
    return;
  }
  for (const { page } of matches) {
    const link = document.createElement("a");
    link.href = `${root}${page.path}`;
    link.textContent = page.title;
    const detail = document.createElement("small");
    detail.textContent = page.description;
    link.append(detail);
    results.append(link);
  }
}

function openSearch() {
  input.value = "";
  renderSearch();
  dialog.showModal();
  input.focus();
}

document.querySelectorAll(".search-trigger").forEach((button) => button.addEventListener("click", openSearch));
input.addEventListener("input", renderSearch);
dialog.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target === input && !event.isComposing) {
    event.preventDefault();
    results.querySelector("a")?.click();
  }
  if (event.key === "Escape") {
    event.preventDefault();
    dialog.close();
  }
});
results.addEventListener("click", (event) => {
  if (event.target.closest("a")) dialog.close();
});
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!dialog.open) openSearch();
  }
});
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
