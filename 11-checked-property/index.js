// Lesson 11 - Checked property

const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const payPalBtn = document.getElementById("payPalBtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mySubmit.onclick = function () {
  if (myCheckBox.checked) {
    subResult.textContent = "Bạn đã đăng ký!";
  } else {
    subResult.textContent = "Bạn CHƯA đăng ký!";
  }

  if (visaBtn.checked) {
    paymentResult.textContent = "Bạn đang thanh toán bằng thẻ Visa.";
  } else if (masterCardBtn.checked) {
    paymentResult.textContent = "Bạn đang thanh toán bằng thẻ MasterCard.";
  } else if (payPalBtn.checked) {
    paymentResult.textContent = "Bạn đang thanh toán bằng PayPal.";
  } else {
    paymentResult.textContent = "Bạn phải chọn một phương thức thanh toán!";
  }
};
