// Lesson 27 - Rest parameters

function sum(...numbers) {
  let result = 0;
  for (let number of numbers) {
    result += number;
  }
  return result;
}

function getAverage(...numbers) {
  let result = 0;
  for (let number of numbers) {
    result += number;
  }
  return result / numbers.length;
}

console.log("Tổng:", sum(1, 2, 3, 4, 5));
console.log("Trung bình:", getAverage(75, 100, 85, 90, 50));

function combineStrings(...strings) {
  return strings.join(" ");
}
console.log(combineStrings("Mr.", "SpongeBob", "SquarePants", "III"));
