let addTask = document.querySelector("#add-task");
let container = document.querySelector("#container");
let overlayContainer = document.querySelector("#overlay-container");
let overlayForm = document.querySelector("#overlay-form");
let overlayInp = document.querySelector("#overlay-input");
let mainform = document.querySelector("#main-form");
let inp = document.querySelector("#task-input");
let select = document.querySelector("select");
let themeToggle = document.querySelector("#theme-toggle");

let taskIdCounter = 1;
let taskStatus = "Incomplete";

// GLOBAL STATE: Keep track of which card is actively being edited
let currentTaskCard = null;

function setTheme(theme) {
  let isLightTheme = theme === "light";

  document.body.classList.toggle("light-theme", isLightTheme);
  themeToggle.textContent = isLightTheme ? "\u263e" : "\u2600";
  themeToggle.setAttribute(
    "aria-label",
    isLightTheme ? "Switch to dark theme" : "Switch to light theme"
  );
  localStorage.setItem("theme", theme);
}

setTheme(localStorage.getItem("theme") || "dark");

themeToggle.addEventListener("click", () => {
  let nextTheme = document.body.classList.contains("light-theme")
    ? "dark"
    : "light";

  setTheme(nextTheme);
});

mainform.addEventListener("submit", (events) => {
  events.preventDefault();

  if (inp.value.trim() === "") {
    alert("Bhayya kuch likho toh sahi ");
    return;
  }

  // Declared locally inside the event handler so every card is unique
  let taskCard = document.createElement("div");
  taskCard.classList.add("task-card");

  taskCard.innerHTML = `
    <span class="text-black">${taskIdCounter}</span>
    <p>${inp.value}</p>
    <button class="btn-edit">Edit</button>
    <button class="btn-done">Done</button>
    <button class="btn-del">Delete</button>
  `;

  taskCard.dataset.taskId = taskIdCounter;
  taskCard.dataset.taskStatus = taskStatus;
  taskCard.dataset.taskCategory = select.value;

  taskIdCounter += 1;
  container.append(taskCard);

  // Card Internal Controls (Done, Delete, Edit Trigger)
  taskCard.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-done")) {
      taskCard.dataset.taskStatus = "Completed";
      taskCard.style.opacity = "0.5";
      e.target.textContent = "Completed Boss";
      e.target.disabled = true;
    }

    if (e.target.classList.contains("btn-del")) {
      taskCard.remove();
    }

    if (e.target.classList.contains("btn-edit")) {
      // 1. Store this specific card in our global tracker
      currentTaskCard = taskCard;

      // 2. Pre-fill the overlay input field with the current task text so that if user want to just edit typos , they won't have to write the whole task once again 
      let currentText = taskCard.querySelector("p").textContent;
      overlayInp.value = currentText;
      
      overlayContainer.style.display = "flex";
    }
  });

  mainform.reset();
});

// GLOBAL OVERLAY SUBMIT: Runs independently, updates the tracked card
overlayForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Target the <p> tag inside the SPECIFIC card we tracked
  let pTag = currentTaskCard.querySelector("p");

  pTag.textContent = overlayInp.value;

  if(pTag.textContent.trim() === ""){
    alert("kuch likho toh baashhah");
    return 
    
  }

  overlayContainer.style.display = "none";

  // Clear our global tracking reference
  currentTaskCard = null;

  overlayForm.reset();
});
