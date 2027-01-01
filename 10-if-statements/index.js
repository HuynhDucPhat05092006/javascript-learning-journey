// Lesson 10 - If statements

const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");

mySubmit.onclick = function () {
  let age = Number(myText.value);

  if (myText.value.trim() === "" || Number.isNaN(age)) {
    resultElement.textContent = "Vui lòng nhập tuổi hợp lệ.";
  } else if (age >= 100) {
    resultElement.textContent = "Bạn quá lớn tuổi để vào trang này.";
  } else if (age === 0) {
    resultElement.textContent = "Bạn không thể vào. Bạn vừa mới sinh ra.";
  } else if (age >= 18) {
    resultElement.textContent = "Bạn đủ tuổi để vào trang web này.";
  } else if (age < 0) {
    resultElement.textContent = "Tuổi của bạn không thể nhỏ hơn 0.";
  } else {
    resultElement.textContent = "Bạn phải từ 18 tuổi trở lên để vào trang này.";
  }
};
