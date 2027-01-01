// Lesson 52 - setTimeout()

let timeoutId;

function startTimer() {
  timeoutId = setTimeout(() => window.alert("Xin chào!"), 3000);
  console.log("STARTED");
}

function clearTimer() {
  clearTimeout(timeoutId);
  console.log("CLEARED");
}
