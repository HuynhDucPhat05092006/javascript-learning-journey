// Lesson 66 - NodeLists

let buttons = document.querySelectorAll(".myButtons");

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.target.remove();
    buttons = document.querySelectorAll(".myButtons");
    console.log(buttons);
  });
});
