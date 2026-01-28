// one Start 
let divOne =document.getElementById('divOne');
let inputOne =document.getElementById('inputOne');
let BtnOne =document.getElementById('BtnOne');
let errorone =document.getElementById('errorone');
let textOne =document.getElementById('textOne');

// one End 
//  two Start
let sectionTwo =document.getElementById('sectionTwo');
let inputTwo =document.getElementById('inputTwo');
let BtnTwo =document.getElementById('BtnTwo');
let errortwo =document.getElementById('errortwo');
let textTwo =document.getElementById('textTwo');
//  two End
// three Start
let divThree =document.getElementById('divThree');
let inputThree =document.getElementById('inputThree');
let BtnThree =document.getElementById('BtnThree');
let errorthree =document.getElementById('errorthree');
// three End

BtnOne.addEventListener("click", () => {
  if (inputOne.value == "") {
    errorone.style.display = "block";
  } else {
    divOne.parentElement.style.display = "none";
    sectionTwo.classList.remove("hidden");
    textOne.innerText = `Player-1 ${inputOne.value}`;
  }
});
BtnTwo.addEventListener("click", () => {
  if (inputTwo.value == "") {
    errortwo.style.display = "block";
  } else {
    sectionTwo.classList.add("hidden");
    divThree.classList.remove("hidden");
  }
});
BtnThree.addEventListener('click', ()=>{
  if (inputThree.value="") {
  errorthree.style.display="block";
}
else{
  divThree.classList.add("hidden");
//   fourthScn.style.display="block"
}
})
