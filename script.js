

let dropdownButton = document.getElementById("dropdown-btn");
let dropdownBox = document.getElementById("dropdown-box");
const dropIcon = document.querySelector(".fi-rs-angle-small-down")

console.log(dropIcon)

dropdownButton.addEventListener("click", clicked)

let openCondition = false
function clicked() {
    if(openCondition === false){
        dropdownBox.classList.remove("hidden")
        dropIcon.style.transform = "rotate(180deg)"
        openCondition = true
    }
    else{
        dropdownBox.classList.add("hidden")
        dropIcon.style.transform = "rotate(0deg)"
        openCondition = false
    }

    
}
