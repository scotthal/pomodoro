const initialTimerValueMillis = 7 * 1000;

const app = document.querySelector<HTMLDivElement>("#app")!;

const formElement = document.createElement("form");
formElement.action = "";
formElement.method = "post";

const submitElement = document.createElement("input");
submitElement.type = "submit";
submitElement.value = "Reset";

formElement.appendChild(submitElement);
app.appendChild(formElement);

const timerElement = document.createElement("h1");
timerElement.id = "currentTimer";
timerElement.innerText = "0:00";
app.appendChild(timerElement);

type TimerState = {
  timerElement: HTMLElement;
  startTimeMillis: number;
  durationMillis: number;
  running: boolean;
  cancelToken: number;
};

function formatMillis(millis: number): string {
  if (millis < 0) {
    millis = 0;
  }
  const minutes = Math.floor(millis / 60000);
  const seconds = Math.floor((millis % 60000) / 1000);
  const secondsPad = seconds < 10 ? "0" : "";
  return `${minutes}:${secondsPad}${seconds}`;
}

function initializeTimer(timerElement: HTMLElement, millis: number): TimerState {
  if (millis < 0) {
    millis = 0;
  }
  timerElement.innerText = formatMillis(millis);
  return {
    timerElement: timerElement,
    startTimeMillis: Date.now(),
    durationMillis: millis,
    running: false,
    cancelToken: 0,
  };
}

function startTimer(timerState: TimerState) {
  timerState.running = true;
  timerState.cancelToken = setTimeout(updateTimer, 100, timerState);
}

function stopTimer(timerState: TimerState) {
  if (timerState.running) {
    timerState.running = false;
  }
  if (timerState.cancelToken) {
    clearTimeout(timerState.cancelToken);
    timerState.cancelToken = 0;
  }
}

function updateTimer(timerState: TimerState) {
  if (!timerState.running) {
    return;
  }

  const timerElement = timerState.timerElement;
  const elapsedMillis = Date.now() - timerState.startTimeMillis;
  const remainingMillis = timerState.durationMillis - elapsedMillis;

  if (remainingMillis > 0) {
    timerElement.innerText = formatMillis(remainingMillis);
    timerState.cancelToken = setTimeout(updateTimer, 100, timerState);
  } else {
    timerElement.innerText = `Time's up!`;
    stopTimer(timerState);
  }
}

function resetTimer(timerState: TimerState) {
  if (timerState.running) {
    stopTimer(timerState);
  }
  timerState.startTimeMillis = Date.now();
  startTimer(timerState);
}

const timerState = initializeTimer(timerElement, initialTimerValueMillis);
formElement.addEventListener("submit", (event) => {
  resetTimer(timerState);
  event.preventDefault();
});
startTimer(timerState);
