// Lesson 35 - Function expressions

const numbers = [1, 2, 3, 4, 5, 6];

const squares = numbers.map(function (element) {
  return Math.pow(element, 2);
});
const cubes = numbers.map(function (element) {
  return Math.pow(element, 3);
});
const evenNums = numbers.filter(function (element) {
  return element % 2 === 0;
});
const total = numbers.reduce(function (accumulator, element) {
  return accumulator + element;
});

console.log("Bình phương:", squares);
console.log("Lập phương:", cubes);
console.log("Số chẵn:", evenNums);
console.log("Tổng:", total);
