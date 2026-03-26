let hr = 0;
let min = 0;
let sec = 0;
let timer = null;
document.getElementById("start").addEventListener("click", function () {
  if (timer != null) return;
  timer = setInterval(runStopWatch, 1000);
});
document.getElementById("stop").addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
});
document.getElementById("reset").addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  hr = 0;
  min = 0;
  sec = 0;
  document.getElementById("time").textContent = "00 : 00 : 00";
});
function runStopWatch() {
  sec++;
  if (sec === 60) {
    sec = 0;
    min++;
  }
  if (min === 60) {
    min = 0;
    hr++;
  }
  document.getElementById("time").textContent =
    format(hr) + ":" + format(min) + ":" + format(sec);
  function format(num) {
    return num < 10 ? "0" + num : num;
  }
}
