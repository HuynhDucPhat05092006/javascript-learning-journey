// Lesson 16 - Method chaining

let username = window.prompt("Nhập tên người dùng của bạn:");

username =
  username.trim().charAt(0).toUpperCase() +
  username.trim().slice(1).toLowerCase();
console.log("Tên sau khi chuẩn hóa:", username);
