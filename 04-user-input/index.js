// Lesson 4 - Accept user input

let username;

document.getElementById("mySubmit").onclick = function () {
  username = document.getElementById("myText").value;
  document.getElementById("myH1").textContent = `Xin chào ${username}`;
};
