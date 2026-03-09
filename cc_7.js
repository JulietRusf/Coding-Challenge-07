const input = document.getElementById("headlineInput");
const button = document.getElementById("updateBtn");
const cta = document.getElementById("cta");

button.addEventListener("click", function(){

    const newHeadline = input.value;

    if(newHeadline !== ""){
        cta.textContent = newHeadline;
    }

});
