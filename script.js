let timers = [4500, 5100, 5400, 5700];
let intervals = [null, null, null, null];
let pausedTimes = [...timers];

function formatTime(seconds) {
    let h = String(Math.floor(seconds / 3600)).padStart(2, '0');
    let m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    let s = String(seconds % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function updateTimers() {
    timers.forEach((time, i) => {
        document.getElementById(`timer${i + 1}`).innerText = formatTime(time);
    });
}

function startTimers() {
    stopTimers();
    timers = [4500, 5100, 5400, 5700];
    runTimers();
}

function stopTimers() {
    intervals.forEach(interval => clearInterval(interval));
    pausedTimes = [...timers];
}

function playTimers() {
    timers = [...pausedTimes];
    runTimers();
}

function resetTimers() {
    stopTimers();
    timers = [4500, 5100, 5400, 5700];
    updateTimers();
}

function runTimers() {
    timers.forEach((_, i) => {
        intervals[i] = setInterval(() => {
            if (timers[i] > 0) {
                timers[i]--;
                document.getElementById(`timer${i + 1}`).innerText = formatTime(timers[i]);
            } else {
                clearInterval(intervals[i]);
            }
        }, 1000);
    });
}

updateTimers();