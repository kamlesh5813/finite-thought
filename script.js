const textarea = document.getElementById("thought");
const submitBtn = document.getElementById("submit");
const count = document.getElementById("count");
const message = document.getElementById("message");

const LOCK_TIME = 10 * 60 * 1000; // 10 minutes
const lockUntil = localStorage.getItem("lockUntil");

// Lock check on load
if (lockUntil && Date.now() < lockUntil) {
  lockPage();
}

// Character counter
textarea.addEventListener("input", () => {
  count.textContent = 140 - textarea.value.length;
});

// Submit handler
submitBtn.addEventListener("click", () => {
  if (!textarea.value.trim()) return;

  textarea.disabled = true;
  submitBtn.disabled = true;

  textarea.classList.add("fade");

  setTimeout(() => {
    textarea.style.display = "none";
    submitBtn.style.display = "none";
    count.style.display = "none";
    message.classList.add("visible");
  }, 2000);

  localStorage.setItem("lockUntil", Date.now() + LOCK_TIME);
});

// Lock page function
function lockPage() {
  textarea.disabled = true;
  submitBtn.disabled = true;
  textarea.placeholder = "Come back later.";
}
