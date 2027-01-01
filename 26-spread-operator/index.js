// Lesson 26 - Spread operator

let numbers = [1, 2, 3, 4, 5];
let maximum = Math.max(...numbers);
let minimum = Math.min(...numbers);
console.log("Max:", maximum, "| Min:", minimum);

let username = "Bro Code";
let letters = [...username].join("-");
console.log(letters);

let fruits = ["táo", "cam", "chuối"];
let vegetables = ["cà rốt", "cần tây", "khoai tây"];
let foods = [...fruits, ...vegetables, "trứng", "sữa"];
console.log(foods);
