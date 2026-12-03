// Simple 4-Phase AI/ML Roadmap data for MVP 1
const roadmapPhases = [
  {
    title: "Phase 1: Python & Math Basics",
    hours: "Week 1-2 (~15 hrs)",
    checkpoint: "Prerequisite Checkpoint",
    tasks: [
      { text: "Python for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=rfscVS0vtbw" },
      { text: "Linear Algebra Essentials (3Blue1Brown)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" },
      { text: "Probability & Statistics Basics (Khan Academy)", url: "https://www.khanacademy.org/math/statistics-probability" }
    ]
  },
  {
    title: "Phase 2: Data Handling",
    hours: "Week 3-4 (~12 hrs)",
    checkpoint: "Milestone 1",
    tasks: [
      { text: "NumPy & Pandas Tutorial (Corey Schafer)", url: "https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS" },
      { text: "Data Cleaning & Visualization (Kaggle Learn)", url: "https://www.kaggle.com/learn/pandas" }
    ]
  },
  {
    title: "Phase 3: Core Machine Learning",
    hours: "Week 5-7 (~20 hrs)",
    checkpoint: "Milestone 2",
    tasks: [
      { text: "Supervised & Unsupervised ML (Andrew Ng / Coursera)", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
      { text: "Scikit-Learn Crash Course", url: "https://scikit-learn.org/stable/tutorial/index.html" }
    ]
  },
  {
    title: "Phase 4: Mini Project & Portfolio",
    hours: "Week 8 (~10 hrs)",
    checkpoint: "Final Milestone",
    tasks: [
      { text: "Build 1 End-to-End ML Project (Kaggle)", url: "https://www.kaggle.com/competitions" },
      { text: "Push code & README to GitHub", url: "https://docs.github.com/en/get-started/quickstart/hello-world" }
    ]
  }
];

const generateBtn = document.getElementById("generate-btn");
const roadmapOutput = document.getElementById("roadmap-output");
const phasesContainer = document.getElementById("phases-container");
const roadmapSummary = document.getElementById("roadmap-summary");
const progressText = document.getElementById("progress-text");
const progressBarFill = document.getElementById("progress-bar-fill");

function updateProgress() {
  const checkboxes = document.querySelectorAll(".task-checkbox");
  const total = checkboxes.length;
  const checked = document.querySelectorAll(".task-checkbox:checked").length;
  const percent = total === 0 ? 0 : Math.round((checked / total) * 100);

  progressText.textContent = percent + "%";
  progressBarFill.style.width = percent + "%";
}

generateBtn.addEventListener("click", function () {
  const level = document.getElementById("skill-level").value;
  const q1 = document.querySelector('input[name="q1"]:checked').value;
  const q2 = document.querySelector('input[name="q2"]:checked').value;

  // Show a helpful note based on the 5-question check
  if (level === "intermediate" && q1 === "yes" && q2 === "yes") {
    roadmapSummary.textContent = "You already know Python & Math basics—you can skip ahead to Phase 2!";
  } else {
    roadmapSummary.textContent = "Recommended: Start from Phase 1 to clear your prerequisite checkpoints.";
  }

  // Render the 4 phases
  phasesContainer.innerHTML = "";
  roadmapPhases.forEach(function (phase) {
    const card = document.createElement("div");
    card.className = "phase-card";

    let tasksHtml = "";
    phase.tasks.forEach(function (task) {
      tasksHtml += `
        <li>
          <input type="checkbox" class="task-checkbox" />
          <a href="${task.url}" target="_blank" rel="noopener noreferrer">${task.text}</a>
        </li>
      `;
    });

    card.innerHTML = `
      <span class="checkpoint-tag">${phase.checkpoint}</span>
      <h4>${phase.title}</h4>
      <p class="phase-meta">${phase.hours}</p>
      <ul class="task-list">${tasksHtml}</ul>
    `;
    phasesContainer.appendChild(card);
  });

  // Attach change listeners to checkboxes
  document.querySelectorAll(".task-checkbox").forEach(function (box) {
    box.addEventListener("change", updateProgress);
  });

  updateProgress();
  roadmapOutput.classList.remove("hidden");
  roadmapOutput.scrollIntoView({ behavior: "smooth" });
});
