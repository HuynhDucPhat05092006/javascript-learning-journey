// Lesson 5 - Type conversion

let age = window.prompt("Bạn bao nhiêu tuổi?");
age = Number(age);
age += 1;
console.log("Tuổi năm sau:", age, typeof age);

let x = Number("pizza"); // NaN
let y = String(123); // "123"
let z = Boolean("pizza"); // true
console.log(x, typeof x);
console.log(y, typeof y);
console.log(z, typeof z);
