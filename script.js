// reference: https://dev.to/quicksilversel/create-a-darklight-mode-toggle-using-javascript-localstorage-55fd
const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");

function updateThemeButton() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  themeButton.setAttribute("aria-pressed", isDark);
  themeIcon.textContent = isDark ? "☾" : "☀";
}

themeButton.addEventListener("click", function () {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeButton();
});

updateThemeButton();

// reference: https://www.freecodecamp.org/news/how-to-make-a-custom-mouse-cursor-with-css-and-javascript/
const cursor = document.querySelector(".cursor");
const hasMouse = window.matchMedia("(pointer: fine)").matches;

const moveCursor = (e) => {
  const mouseY = e.clientY;
  const mouseX = e.clientX;

  cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  cursor.classList.add("is-visible");
};

const pressCursor = (e) => {
  createBurst(e.clientX, e.clientY);
};

if (hasMouse) {
  document.body.classList.add("has-custom-cursor");

  window.addEventListener("mousemove", moveCursor);
  window.addEventListener("mousedown", pressCursor);
}

//reference: https://webdesign.tutsplus.com/javascript-sparkle-cursor--cms-109158t
const colors = ["#f49bb4", "#f6c453"];

function createDot(x, y, angle) {
  const dot = document.createElement("div");
  dot.classList.add("cursor-dot");
  dot.setAttribute("aria-hidden", "true");
  const color = colors[Math.floor(Math.random() * colors.length)];
  const distance = 28;
  dot.style.backgroundColor = color;
  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
  document.body.appendChild(dot);
  dot.animate(
    [
      {
        opacity: 1,
        transform: "translate(-50%, -50%) scale(1)",
      },
      {
        opacity: 0,
        transform: `translate(calc(-50% + ${
          Math.cos(angle) * distance
        }px), calc(-50% + ${Math.sin(angle) * distance}px)) scale(0.3)`,
      },
    ],
    {
      duration: 600,
      easing: "ease-out",
      fill: "forwards",
    },
  );
  setTimeout(() => {
    dot.remove();
  }, 600);
}

function createBurst(x, y) {
  for (let i = 0; i < 8; i++) {
    const angle = ((Math.PI * 2) / 8) * i;
    createDot(x, y, angle);
  }
}

// reference: https://codepen.io/saheeranas/pen/zepyyG
const filterBtns = document.querySelectorAll(".filter-button");
const items = document.querySelectorAll(".project-grid .project-card");
let filterSelected = "";

filterBtns.forEach(function (filterBtn) {
  filterBtn.addEventListener("click", function () {
    filterBtns.forEach(function (item) {
      item.setAttribute("aria-pressed", "false");
    });
    this.setAttribute("aria-pressed", "true");

    items.forEach(function (item) {
      item.hidden = false;
    });

    filterSelected = this.getAttribute("data-filter");

    if (filterSelected !== "All") {
      const itemsHidden = document.querySelectorAll(
        `.project-grid .project-card:not([data-category="${filterSelected}"])`,
      );
      itemsHidden.forEach(function (item) {
        item.hidden = true;
      });
    }
  });
});
