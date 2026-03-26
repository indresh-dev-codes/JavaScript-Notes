function updateClock() {
  let now = new Date();

  let hr = now.getHours();
  let min = now.getMinutes();
  let sec = now.getSeconds();

  let ampm = hr >= 12 ? "PM" : "AM";

  hr = hr % 12;
  hr = hr ? hr : 12; // 0 becomes 12

  document.getElementById("clock").textContent =
    format(hr) + " : " + format(min) + " : " + format(sec) + " " + ampm;
}

setInterval(updateClock, 1000);

function format(num) {
  return num < 10 ? "0" + num : num;
}