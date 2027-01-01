// Lesson 14 - String methods

let userName = "BroCode";

console.log("Ký tự đầu:", userName.charAt(0));
console.log("Vị trí chữ o đầu tiên:", userName.indexOf("o"));
console.log("Vị trí chữ o cuối cùng:", userName.lastIndexOf("o"));
console.log("Độ dài:", userName.length);
console.log("In hoa:", userName.toUpperCase());
console.log("In thường:", userName.toLowerCase());
console.log("Lặp lại 3 lần:", userName.repeat(3));

let phoneNumber = "123-456-7890";
phoneNumber = phoneNumber.replaceAll("-", "/");
console.log("Số điện thoại:", phoneNumber.padStart(15, "0"));
