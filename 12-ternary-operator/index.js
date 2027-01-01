// Lesson 12 - Ternary operator

let age = 21;
let message = age >= 18 ? "Bạn là người lớn" : "Bạn là trẻ vị thành niên";
console.log(message);

let purchaseAmount = 125;
let discount = purchaseAmount >= 100 ? 10 : 0;
console.log(
  `Tổng tiền của bạn là $${purchaseAmount - purchaseAmount * (discount / 100)}`,
);
