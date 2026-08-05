let heading = document.getElementById("heading");

let paragraphs = document.getElementsByClassName("para");

let firstPara = document.querySelector(".para");

let allPara = document.querySelectorAll(".para");

function show() {
    console.log(heading.innerHTML);
    console.log(paragraphs);
    console.log(firstPara.innerHTML);
    console.log(allPara);
}