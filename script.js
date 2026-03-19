const form = document.getElementById("laneForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  activeLane: document.getElementById("activeLane"),
  deferredQueue: document.getElementById("deferredQueue"),
  riskSummary: document.getElementById("riskSummary"),
  progressUpdate: document.getElementById("progressUpdate"),
};

const sampleData = {
  project: "Conversion sprint retainer",
  goal: "Ship the highest-impact launch assets before Friday",
  tasks: [
    "Finalize landing page hero",
    "Approve paid ad copy",
    "Resize social image set",
    "Clean dashboard naming",
    "Polish internal SOP notes",
  ].join("\n"),
  constraint: "Only one review window remains this week",
  risk: "Launch slips and revisions multiply",
};

function toTasks(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildLane(values) {
  const tasks = toTasks(values.tasks);
  const active = tasks.slice(0, 3);
  const deferred = tasks.slice(3);

  outputs.activeLane.textContent =
    active.length > 0
      ? active.map((task, index) => `${index + 1}. ${task}`).join("\n")
      : "1. Add tasks to generate an active lane.";

  outputs.deferredQueue.textContent =
    deferred.length > 0
      ? deferred.map((task) => `- ${task}`).join("\n")
      : "- No deferred items yet.";

  outputs.riskSummary.textContent = [
    `Goal: ${values.goal || "No goal entered yet."}`,
    `Constraint: ${values.constraint || "No constraint entered yet."}`,
    `If focus remains spread out, ${values.risk || "delivery quality will drop"}.`,
    `Recommendation: protect the active lane first and keep the rest parked until capacity opens.`,
  ].join("\n");

  outputs.progressUpdate.textContent = [
    `For ${values.project || "this project"}, I am narrowing delivery into one execution lane so the most important work lands first.`,
    ``,
    `Active lane: ${active.join(", ") || "no active tasks yet"}.`,
    `Deferred for later: ${deferred.join(", ") || "nothing deferred yet"}.`,
    ``,
    `Given ${values.constraint || "current constraints"}, this is the cleanest way to protect ${values.goal || "the main goal"} and avoid ${values.risk || "avoidable delays"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    tasks: String(data.get("tasks") || "").trim(),
    constraint: String(data.get("constraint") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildLane(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildLane(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildLane(sampleData);
