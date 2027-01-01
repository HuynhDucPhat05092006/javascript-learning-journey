// Lesson 45 - Destructuring

// 1. Hoán đổi giá trị 2 biến
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);

// 2. Gán phần tử mảng cho biến
const colors = ["red", "green", "blue", "black", "white"];
const [firstColor, secondColor, thirdColor, ...extraColors] = colors;
console.log(firstColor, secondColor, thirdColor, extraColors);

// 3. Destructuring trong tham số hàm
function displayPerson({ firstName, lastName, age, job = "Thất nghiệp" }) {
  console.log(`Tên: ${firstName} ${lastName} | Tuổi: ${age} | Nghề: ${job}`);
}

const person1 = {
  firstName: "SpongeBob",
  lastName: "SquarePants",
  age: 30,
  job: "Đầu bếp",
};
displayPerson(person1);
