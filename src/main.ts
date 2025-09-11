const app = document.querySelector<HTMLDivElement>("#app")!;

const content = document.createElement("h1");
content.id = "currentTimer";
content.innerText = "0:00";
app.appendChild(content);

type TimerState = {
  startTimeMillis: number;
  durationMillis: number;
};

const timerState = initializeTimer(content, 7 * 1000);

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
  return {startTimeMillis: Date.now(), durationMillis: millis};
}

function updateTimer(timerElement: HTMLElement, timerState: TimerState) {
  const elapsedMillis = Date.now() - timerState.startTimeMillis;
  const remainingMillis = timerState.durationMillis - elapsedMillis;

  if (remainingMillis > 0) {
    timerElement.innerText = formatMillis(remainingMillis);
    setTimeout(updateTimer, 100, timerElement, timerState);
  } else {
    timerElement.innerText = `Time's up!`;
  }
}

setTimeout(updateTimer, 100, content, timerState);
