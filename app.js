const { interval } = rxjs;
const { scan } = rxjs.operators;

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const timeEl = document.getElementById('time');

let subscription;
let elapsedSeconds = 0;

// Start / Resume
startBtn.addEventListener('click', () => {
  if (subscription) return; // prevent multiple intervals

  subscription = interval(1000).pipe(
    scan(acc => acc + 1, elapsedSeconds)
  ).subscribe(value => {
    elapsedSeconds = value;
    timeEl.textContent = elapsedSeconds;
  });
});

// Stop / Pause
stopBtn.addEventListener('click', () => {
  if (subscription) {
    subscription.unsubscribe();
    subscription = null;
  }
});

// Reset
resetBtn.addEventListener('click', () => {
  if (subscription) {
    subscription.unsubscribe();
    subscription = null;
  }
  elapsedSeconds = 0;
  timeEl.textContent = 0;
});
