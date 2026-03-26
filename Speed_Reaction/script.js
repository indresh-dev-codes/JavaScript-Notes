let start_time;
let end_time;
let react_time;

let best = Infinity;

let start = document.getElementById("startBtn");
let box = document.getElementById("box");
let result = document.getElementById("result");
let bestScoreText = document.getElementById("best_score");

box.style.position = "absolute";

start.addEventListener("click", function () {
  box.style.display = "none";
  result.textContent = "Wait for the box...";

  let delay = Math.random() * 3000 + 1000;

  setTimeout(() => {
    let topPos = Math.random() * 400;
    let leftPos = Math.random() * 400;

    let r = Math.floor(Math.random() * 255);
    let g = Math.floor(Math.random() * 255);
    let b = Math.floor(Math.random() * 255);

    box.style.backgroundColor = `rgb(${r},${g},${b})`;

    box.style.top = topPos + "px";
    box.style.left = leftPos + "px";

    box.style.display = "block";

    start_time = new Date().getTime();
  }, delay);
  start.disabled = true;
});

box.addEventListener("click", function () {
  end_time = new Date().getTime();

  react_time = ((end_time - start_time) / 1000).toFixed(3);

  if (react_time < best) {
    best = react_time;
  }

  result.textContent = `Your reaction time: ${react_time} seconds`;

  bestScoreText.textContent = `Best Score: ${best} seconds`;

  box.style.display = "none";
  start.disabled = false;
});
