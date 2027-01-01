// Lesson 61 - DOM navigation

const ulElements = document.querySelectorAll("ul");

ulElements.forEach((ulElement) => {
  const firstChild = ulElement.firstElementChild;
  firstChild.style.backgroundColor = "yellow";

  const lastChild = ulElement.lastElementChild;
  lastChild.style.backgroundColor = "lightgreen";
});
