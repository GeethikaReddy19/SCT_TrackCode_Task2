 window.onload = function () {
  let seconds = 0;
  let tens = 0;
  let Interval;

  const appendTens = document.getElementById("tens");
  const appendSeconds = document.getElementById("seconds");
  const buttonStart = document.getElementById("button-start");
  const buttonStop = document.getElementById("button-stop");
  const buttonReset = document.getElementById("button-reset");
  const laps = document.getElementById("laps");

  buttonStart.onclick = function () {
    clearInterval(Interval);
    Interval = setInterval(startTimer, 10);
  };

  buttonStop.onclick = function () {
    clearInterval(Interval);
    recordLap();
  };

  buttonReset.onclick = function () {
    clearInterval(Interval);
    tens = 0;
    seconds = 0;
    appendTens.innerHTML = "00";
    appendSeconds.innerHTML = "00";
    laps.innerHTML = "";
  };

  function startTimer() {
    tens++;
    if (tens <= 9) {
      appendTens.innerHTML = "0" + tens;
    } else if (tens <= 99) {
      appendTens.innerHTML = tens;
    } else {
      tens = 0;
      seconds++;
      appendTens.innerHTML = "00";
      appendSeconds.innerHTML = seconds <= 9 ? "0" + seconds : seconds;
    }
  }

  function recordLap() {
    const lapTime = `${appendSeconds.innerHTML}:${appendTens.innerHTML}`;
    const li = document.createElement("li");
    li.textContent = lapTime;
    laps.appendChild(li);
  }
};
