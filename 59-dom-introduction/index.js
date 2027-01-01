// Lesson 59 - What is the DOM?

const username = "Bro Code";
const welcomeMsg = document.getElementById("welcome-msg");

welcomeMsg.textContent += username === "" ? "Guest" : username;
console.dir(document);
