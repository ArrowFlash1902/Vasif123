const target = document.querySelector("[data-reaction-target]");
const message = document.querySelector("[data-game-message]");
const bestOutput = document.querySelector("[data-best]");

if (target && message && bestOutput) {
  let state = "idle";
  let timerId;
  let signalAt = 0;
  let best = null;

  try {
    best = Number(localStorage.getItem("reaction-best")) || null;
  } catch {
    // The reaction test still works when browser storage is unavailable.
  }

  function showBest() {
    bestOutput.textContent = best === null ? "—" : String(best);
  }

  function resetRound(nextMessage) {
    window.clearTimeout(timerId);
    state = "idle";
    target.dataset.state = state;
    target.textContent = "Try again";
    message.textContent = nextMessage;
  }

  showBest();

  target.addEventListener("click", () => {
    if (state === "idle" || state === "result") {
      state = "waiting";
      target.dataset.state = state;
      target.textContent = "Wait for green…";
      message.textContent = "Hold on. Don’t click yet.";
      timerId = window.setTimeout(() => {
        state = "go";
        target.dataset.state = state;
        target.textContent = "CLICK!";
        message.textContent = "Now!";
        signalAt = performance.now();
      }, 1200 + Math.random() * 2300);
      return;
    }

    if (state === "waiting") {
      resetRound("Too soon — wait for the signal.");
      return;
    }

    const reaction = Math.round(performance.now() - signalAt);
    state = "result";
    target.dataset.state = state;
    target.textContent = `${reaction} ms — Play again`;
    message.textContent = best === null || reaction < best
      ? "New personal best. Nice."
      : "Round complete. Can you beat it?";

    if (best === null || reaction < best) {
      best = reaction;
      try {
        localStorage.setItem("reaction-best", String(best));
      } catch {
        // The current score still appears when browser storage is unavailable.
      }
      showBest();
    }
  });
}
