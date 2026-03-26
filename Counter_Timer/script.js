let timer = null;
let timeLeft = 0;

const inputBox = document.getElementById("inputBox");
const display = document.getElementById("display");

// START
document.getElementById("start").addEventListener("click", function () {
  if (timer !== null) return; // prevent multiple timers

  timeLeft = Number(inputBox.value);

  if (timeLeft <= 0 || isNaN(timeLeft)) {
    alert("Enter valid seconds");
    return;
  }

  display.textContent = format(timeLeft);

  inputBox.value = "";        // ✅ clear input
  inputBox.disabled = true;   // ✅ optional UX improvement

  timer = setInterval(runCountdown, 1000);
});

// STOP
document.getElementById("stop").addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
});

// RESET
document.getElementById("reset").addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  timeLeft = 0;

  display.textContent = "00";
  inputBox.value = "";
  inputBox.disabled = false; // ✅ enable again
});

// MAIN LOGIC
function runCountdown() {
  if (timeLeft <= 0) {
    clearInterval(timer);
    timer = null;
    alert("Time's up!");
    inputBox.disabled = false;
    return;
  }

  timeLeft--;
  display.textContent = format(timeLeft);
}

// formatting
function format(num) {
  return num < 10 ? "0" + num : num;
}