const myInput = document.querySelector(".myInput")
const icon = document.querySelector("#icon")

icon.addEventListener('click', () => {
    const currentInput = myInput.type

    if(currentInput === "password"){
        icon.src = "./assets/show.jpeg"
        myInput.setAttribute("type", "text")
    }else{
        icon.src = "./assets/hide.png"
        myInput.setAttribute("type", "password")
    }
})