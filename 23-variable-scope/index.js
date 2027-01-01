// Lesson 23 - Variable scope

let x = 3; // Biến toàn cục (Global)

function function1() {
  let x = 1; // Biến cục bộ (Local)
  console.log("Trong function1, x =", x);
}

function function2() {
  let x = 2; // Biến cục bộ (Local)
  console.log("Trong function2, x =", x);
}

function1();
function2();
