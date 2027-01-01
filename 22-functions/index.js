// Lesson 22 - Functions

function add(x, y) {
  return x + y;
}
function subtract(x, y) {
  return x - y;
}
function isEven(number) {
  return number % 2 === 0 ? true : false;
}
function isValidEmail(email) {
  return email.includes("@") ? true : false;
}

console.log("2 + 3 =", add(2, 3));
console.log("10 là số chẵn?", isEven(10));
console.log("Email hợp lệ?", isValidEmail("Bro@fake.com"));
