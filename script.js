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
  { title: "about", description: "Biography and research interests", path: "/index.html" },
  { title: "projects", description: "Selected robotics projects", path: "/projects/index.html" },
  { title: "Autonomous Driving in VEX U", description: "Competition · VEX U World Championship, localization, EKF, PROS and LemLib", path: "/competition/index.html" },
  { title: "CV", description: "Curriculum vitae PDF", path: "/cv/index.html" },
  { title: "Cog-SF: Cognitive Safety Filter", description: "Racing copilot at Johns Hopkins · Spoken cues, Hamilton–Jacobi safety filter, MuJoCo Warp and Assetto Corsa", path: "/projects/safe-rl.html" },
  { title: "SafePi: Runtime Safety Filtering for VLA Policies", description: "Vision-language-action policies · SO-101, π0.5, RGB-D, MuJoCo, recovery after a safety stop, Panda and AEGIS", path: "/projects/safepi.html" },
  { title: "Motion Imitation on the Unitree G1", description: "Monocular video, GVHMR, BeyondMimic, Tai Chi and the Charleston, SuperMimic", path: "/projects/humanoid.html" },
  { title: "Vision-Guided Sweeping Robot", description: "STM32 and Raspberry Pi 5 mobile robotics", path: "/projects/sweeper.html" },
  { title: "Self-Balancing Wheel-Legged Robot", description: "Wheel-legged robot, dual STM32, FOC, IMU, PID and feedback faults", path: "/projects/balancing.html" },
  { title: "Mobile Manipulation", description: "Line following, camera-guided grasping, arm kinematics and STM32 navigation · Video", path: "/projects/mobile-manipulation.html" },
  { title: "Teaching and mentoring", description: "Teaching assistant for Advanced Robotics; mentoring new VEX U members", path: "/index.html#leadership" },
];

const dialog = document.createElement("dialog");
dialog.className = "search-dialog";
dialog.setAttribute("aria-label", "Search site");
dialog.innerHTML = '<input class="search-box" type="search" placeholder="Search pages and projects" aria-label="Search pages and projects"><div class="search-results"></div>';
document.body.append(dialog);

const input = dialog.querySelector(".search-box");
const results = dialog.querySelector(".search-results");
function renderSearch() {
  const query = input.value.trim().toLowerCase();
  const matches = pages.filter((page) => `${page.title} ${page.description}`.toLowerCase().includes(query));
  results.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = "No matches.";
    results.append(empty);
    return;
  }
  for (const page of matches) {
    const link = document.createElement("a");
    link.href = `${root}${page.path}`;
    if (page.path.startsWith("/projects/") && !page.path.endsWith("index.html")) {
      link.target = "_blank";
      link.rel = "noopener";
    }
    link.textContent = page.title + (link.target ? " ↗" : "");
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

// Preserve direct links to experiments inside collapsed sections.
function revealStudy() {
  const target = document.getElementById(location.hash.slice(1));
  const study = target?.closest("details.study");
  if (study && !study.open) {
    study.open = true;
    target.scrollIntoView();
  }
}
window.addEventListener("hashchange", revealStudy);
revealStudy();
