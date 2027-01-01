// Lesson 19 - While loops

let loggedIn = false;
let username;
let password;

while (!loggedIn) {
  username = window.prompt("Nhập username (gợi ý: myUsername):");
  password = window.prompt("Nhập password (gợi ý: myPassword):");

  if (username === "myUsername" && password === "myPassword") {
    loggedIn = true;
    console.log("Bạn đã đăng nhập thành công!");
  } else {
    console.log("Sai thông tin đăng nhập! Vui lòng thử lại.");
  }
}
