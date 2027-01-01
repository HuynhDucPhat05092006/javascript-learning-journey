// Lesson 34 - reduce()

const prices = [5, 30, 10, 25, 15, 20];
const total = prices.reduce(sum);
console.log(`Tổng tiền: $${total.toFixed(2)}`);

function sum(accumulator, element) {
  return accumulator + element;
}

const grades = [75, 50, 90, 80, 65, 95];
const maximum = grades.reduce((acc, el) => Math.max(acc, el));
const minimum = grades.reduce((acc, el) => Math.min(acc, el));
console.log("Điểm cao nhất:", maximum, "| Điểm thấp nhất:", minimum);
