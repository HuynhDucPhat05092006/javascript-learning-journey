// Lesson 18 - Strict equality

const PI = 3.14;

if (PI === "3.14") {
  console.log("Đây là số PI (cùng kiểu dữ liệu)");
} else {
  console.log("Không phải số PI (khác kiểu dữ liệu)");
}

if (PI !== "3.14") {
  console.log("Giá trị hoặc kiểu dữ liệu khác nhau");
}
