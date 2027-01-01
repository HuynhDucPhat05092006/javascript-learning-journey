// Lesson 15 - String slicing

const fullName = "Broseph Code";
let firstName = fullName.slice(0, fullName.indexOf(" "));
let lastName = fullName.slice(fullName.indexOf(" ") + 1);
console.log("Tên:", firstName);
console.log("Họ:", lastName);

const email = "Bro1@gmail.com";
let username = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@") + 1);
console.log("Username:", username);
console.log("Tên miền:", extension);
