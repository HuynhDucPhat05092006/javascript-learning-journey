// Lesson 21 - Number guessing game

const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts = 0;
let guess;
let running = true;

while (running) {
  guess = window.prompt(`Đoán một số từ ${minNum} đến ${maxNum}:`);
  guess = Number(guess);

  if (isNaN(guess)) {
    window.alert("Vui lòng nhập một số hợp lệ!");
  } else if (guess < minNum || guess > maxNum) {
    window.alert("Vui lòng nhập số trong khoảng cho phép!");
  } else {
    attempts++;
    if (guess < answer) {
      window.alert("Thấp quá! Thử lại nhé!");
    } else if (guess > answer) {
      window.alert("Cao quá! Thử lại nhé!");
    } else {
      window.alert(
        `CHÍNH XÁC! Đáp án là ${answer}. Bạn mất ${attempts} lần đoán.`,
      );
      running = false;
    }
  }
}
