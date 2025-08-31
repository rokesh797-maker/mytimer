let timerInterval;
const beep = new Audio("assets/sounds/beep.mp3");
const chime = new Audio("assets/sounds/chime.mp3");
const alarm = new Audio("assets/sounds/alarm.mp3");

function playSound(type) {
  if (type === "beep") beep.play();
  if (type === "chime") chime.play();
  if (type === "alarm") alarm.play();
}

function startCountdown(duration, displayId) {
  let time = duration;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    let minutes = String(Math.floor(time / 60)).padStart(2, "0");
    let seconds = String(time % 60).padStart(2, "0");

    document.getElementById(displayId).textContent = `${minutes}:${seconds}`;
    if (--time < 0) {
      clearInterval(timerInterval);
      document.body.classList.add("flash");
      playSound("alarm");
      setTimeout(() => document.body.classList.remove("flash"), 4000);
    }
  }, 1000);
}
