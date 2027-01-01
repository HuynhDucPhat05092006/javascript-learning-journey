// Lesson 57 - Error handling

try {
  const dividend = Number(window.prompt("Nhập số bị chia:"));
  const divisor = Number(window.prompt("Nhập số chia:"));

  if (divisor == 0) {
    throw new Error("Bạn không thể chia cho 0!");
  }
  if (isNaN(dividend) || isNaN(divisor)) {
    throw new Error("Giá trị nhập vào phải là một số!");
  }

  const result = dividend / divisor;
  console.log(result);
} catch (error) {
  console.error(error);
} finally {
  console.log("Đã đến cuối chương trình!");
}
