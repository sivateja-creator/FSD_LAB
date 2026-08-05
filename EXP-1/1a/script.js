// Selecting element using ID
let heading = document.getElementById("heading");
// Selecting elements using Class
let paragraphs = document.getElementsByClassName("text");
// Selecting using Query Selector
let firstPara = document.querySelector(".text");
// Selecting using Query Selector All
let allPara = document.querySelectorAll(".text");
function changeText() {
heading.innerHTML = "DOM Example";
firstPara.style.color = "blue";
console.log(allPara);
}