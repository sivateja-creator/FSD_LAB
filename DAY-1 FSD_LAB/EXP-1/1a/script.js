let heading=document.getElementById("heading");
let paragraphs=document.getElementsByClassName("text");
let firstpara=document.querySelector(".text");
let allpara=document.querySelector(".text");
function ChangeText(){
    heading.innerHTML="DOM Example";
    firstpara.style.color="blue";
    console.log(allpara);
}