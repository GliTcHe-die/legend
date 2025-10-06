// النص الديناميكي
const typed = document.getElementById("typed");
const words = ["Legend", "Developer", "Dreamer"];
let i = 0;
let j = 0;
let deleting = false;

function type() {
  const current = words[i];
  if (!deleting && j <= current.length) {
    typed.textContent = current.substring(0, j++);
  } else if (deleting && j >= 0) {
    typed.textContent = current.substring(0, j--);
  }

  if (j === current.length + 1) {
    deleting = true;
    setTimeout(type, 1000);
    return;
  } else if (j < 0) {
    deleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(type, deleting ? 100 : 150);
}
type();

// تبديل Dark / Light Mode
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
