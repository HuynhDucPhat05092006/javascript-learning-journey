// Lesson 47 - Arrays of objects

const fruits = [
  { name: "apple", color: "red", calories: 95 },
  { name: "orange", color: "orange", calories: 45 },
  { name: "banana", color: "yellow", calories: 105 },
  { name: "coconut", color: "white", calories: 159 },
  { name: "pineapple", color: "yellow", calories: 37 },
];

const fruitNames = fruits.map((fruit) => fruit.name);
const yellowFruits = fruits.filter((fruit) => fruit.color === "yellow");
const maxFruit = fruits.reduce((max, fruit) =>
  fruit.calories > max.calories ? fruit : max,
);

console.log("Tên các loại quả:", fruitNames);
console.log("Quả màu vàng:", yellowFruits);
console.log("Quả nhiều calo nhất:", maxFruit);
