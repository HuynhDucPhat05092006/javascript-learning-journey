// Lesson 50 - Dates

const date = new Date();

const year = date.getFullYear();
const month = date.getMonth();
const day = date.getDate();
const hour = date.getHours();
const minutes = String(date.getMinutes()).padStart(2, "0");

console.log(`Hiện tại: ${day}/${month + 1}/${year} ${hour}:${minutes}`);

const date1 = new Date("2025-12-31");
const date2 = new Date("2026-01-01");
if (date2 > date1) {
  console.log("Chúc mừng năm mới!");
}
